import { useRouter } from 'next/router';
import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { Red_Hat_Display } from 'next/font/google';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import confetti from 'canvas-confetti';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import ATSTemplate from '@/components/templates/ATSTemplate';
import ModernTemplate from '@/components/templates/ModernTemplate';
import ClassicTemplate from '@/components/templates/ClassicTemplate';
import CreativeTemplate from '@/components/templates/CreativeTemplate';
import TemplateSelector from '@/components/TemplateSelector';
import PDFPreview from '@/components/PDFPreview';
import { HiArrowLeft, HiDocument } from 'react-icons/hi2';

const redHatDisplay = Red_Hat_Display({ subsets: ['latin'] });

export default function PreviewPage() {
  const router = useRouter();
  const {
    fullName,
    email,
    phone,
    city,
    state,
    country,
    summary,
    experience,
    education,
    skills,
    languages,
    hobbies,
    template,
  } = router.query;

  // Deserialize complex objects
  const parsedExperience = experience ? JSON.parse(experience) : [];
  const parsedEducation = education ? JSON.parse(education) : [];
  const parsedLanguages = languages ? JSON.parse(languages) : [];

  const [buttonText, setButtonText] = useState('Download as PDF');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(template || 'ats');
  const [previewMode, setPreviewMode] = useState('template'); // 'template', 'pdf', or 'image'
  const [generatedImageUrl, setGeneratedImageUrl] = useState(null);
  const [showImagePreview, setShowImagePreview] = useState(false);

  // Update selectedTemplate when query parameter changes
  useEffect(() => {
    if (template) {
      setSelectedTemplate(template);
    }
  }, [template]);

  // Prepare resume data object
  const resumeData = {
    fullName,
    email,
    phone,
    location: { city, state, country },
    summary,
    experience: parsedExperience,
    education: parsedEducation,
    skills,
    languages: parsedLanguages,
    hobbies,
  };

  const templates = {
    ats: ATSTemplate,
    modern: ModernTemplate,
    classic: ClassicTemplate,
    creative: CreativeTemplate,
  };

  const generateImagePreview = async () => {
    setIsGenerating(true);
    setButtonText('Generating Image Preview...');

    try {
      // Switch to template mode for capture
      const originalMode = previewMode;
      setPreviewMode('template');
      
      // Wait for template to render
      await new Promise(resolve => setTimeout(resolve, 300));

      // Get the resume content element
      const resumeElement = document.getElementById('resume-content');
      if (!resumeElement) {
        throw new Error('Resume content not found');
      }

      // Generate high-quality image
      const canvas = await html2canvas(resumeElement, {
        scale: 3, // Higher resolution for preview
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        scrollX: 0,
        scrollY: 0,
        logging: false,
      });

      // Convert to image URL
      const imageUrl = canvas.toDataURL('image/png', 1.0);
      setGeneratedImageUrl(imageUrl);
      setShowImagePreview(true);
      setPreviewMode('image');
      
      setButtonText('Generate PDF from Image');
    } catch (error) {
      console.error('Image generation failed:', error);
      setButtonText('Image Generation Failed');
      setTimeout(() => {
        setButtonText('Generate Image Preview');
      }, 3000);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    setButtonText('Converting to PDF...');

    try {
      let imgData;
      
      // Use existing image if available, otherwise generate new one
      if (generatedImageUrl && previewMode === 'image') {
        imgData = generatedImageUrl;
        setButtonText('Creating PDF from Image...');
      } else {
        setButtonText('Generating Image for PDF...');
        
        // Switch to template mode for capture
        const originalMode = previewMode;
        setPreviewMode('template');
        
        // Wait for template to render
        await new Promise(resolve => setTimeout(resolve, 500));

        // Get the resume content element
        const resumeElement = document.getElementById('resume-content');
        if (!resumeElement) {
          throw new Error('Resume content not found');
        }

        // Generate high-quality image for PDF
        const canvas = await html2canvas(resumeElement, {
          scale: 2, // High resolution for PDF
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          width: 794, // A4 width in pixels at 96dpi
          height: 1123, // A4 height in pixels at 96dpi
          scrollX: 0,
          scrollY: 0,
          logging: false,
          onclone: (clonedDoc) => {
            // Ensure fonts are loaded in cloned document
            clonedDoc.fonts?.ready?.then?.(() => {
              console.log('Fonts loaded in cloned document');
            });
          }
        });

        imgData = canvas.toDataURL('image/jpeg', 0.95);
        setPreviewMode(originalMode);
      }

      setButtonText('Processing PDF...');

      // Create PDF with A4 dimensions
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      // Calculate dimensions to fit A4
      const pageWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgWidth = pageWidth;
      
      // Create image element to get dimensions if needed
      const img = new Image();
      img.src = imgData;
      await new Promise((resolve) => {
        img.onload = resolve;
      });
      
      const imgHeight = (img.height * pageWidth) / img.width;
      
      // If content is taller than one page, we need to handle multiple pages
      if (imgHeight > pageHeight) {
        let position = 0;
        
        // Add first page
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        
        // Calculate if we need additional pages
        let remainingHeight = imgHeight - pageHeight;
        
        while (remainingHeight > 0) {
          pdf.addPage();
          position = -pageHeight * (Math.floor((imgHeight - remainingHeight) / pageHeight));
          pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
          remainingHeight -= pageHeight;
        }
      } else {
        // Single page - add with proper positioning
        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
      }

      // Restore original preview mode
      setPreviewMode(originalMode);

      // Save the PDF
      const fileName = `${resumeData.fullName || 'Resume'}_${selectedTemplate.toUpperCase()}_Resume.pdf`;
      pdf.save(fileName);

      setButtonText('Download Complete!');
      setIsSuccess(true);
      handleConfetti();

      setTimeout(() => {
        setButtonText('Download as PDF');
        setIsSuccess(false);
      }, 3000);

    } catch (error) {
      console.error('PDF generation failed:', error);
      setButtonText('Download Failed - Try Again');
      setTimeout(() => {
        setButtonText('Download as PDF');
      }, 3000);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGoBack = () => {
    router.back();
  };

  const handleConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <>
      <Head>
        <title>Preview - Resume Builder</title>
      </Head>
      <div className={`${redHatDisplay.className} min-h-screen bg-gray-900 text-white flex flex-col`}>
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="container mx-auto px-6 py-8">
          <div className="max-w-6xl mx-auto">
            {/* Preview Mode Toggle */}
            <div className="mb-6 flex justify-between items-center">
              <div className="flex gap-3">
                <button
                  className={`px-4 py-2 rounded text-sm font-medium transition ${
                    previewMode === 'template'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  onClick={() => setPreviewMode('template')}
                >
                  Template View
                </button>
                <button
                  className={`px-4 py-2 rounded text-sm font-medium transition ${
                    previewMode === 'image'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  onClick={() => setPreviewMode('image')}
                  disabled={!generatedImageUrl}
                >
                  🖼️ Image Preview
                </button>
                <button
                  className={`px-4 py-2 rounded text-sm font-medium transition ${
                    previewMode === 'pdf'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  onClick={() => setPreviewMode('pdf')}
                >
                  <HiDocument className="inline mr-1" />
                  PDF Preview
                </button>
              </div>
            </div>

            {/* Template Selector - only show in template mode */}
            {previewMode === 'template' && (
              <div className="mb-6">
                <TemplateSelector 
                  selectedTemplate={selectedTemplate}
                  onTemplateChange={setSelectedTemplate}
                />
              </div>
            )}

            {/* Resume Container - A4 Preview */}
            <div className="bg-gray-100 p-6 rounded-lg flex justify-center">
              <div className="transform scale-75 origin-top shadow-2xl">
                {previewMode === 'image' && generatedImageUrl ? (
                  <div className="bg-white shadow-2xl" style={{width: '794px', minHeight: '1123px'}}>
                    <Image 
                      src={generatedImageUrl} 
                      alt="Generated Resume Image" 
                      className="w-full h-auto"
                      style={{maxWidth: '794px'}}
                    />
                  </div>
                ) : previewMode === 'pdf' ? (
                  <PDFPreview resumeData={resumeData} />
                ) : (
                  React.createElement(templates[selectedTemplate], { resumeData })
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4 mt-8">
              <button
                onClick={handleGoBack}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors"
                disabled={isGenerating}
              >
                <HiArrowLeft className="inline-block mr-1" /> Edit Resume
              </button>
              
              {/* Two-step process: Generate Image then PDF */}
              {!generatedImageUrl ? (
                <button
                  onClick={generateImagePreview}
                  className={`px-6 py-3 rounded-lg transition-colors ${
                    isGenerating 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-green-600 hover:bg-green-700'
                  } text-white`}
                  disabled={isGenerating}
                >
                  🖼️ Generate Image Preview
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setGeneratedImageUrl(null);
                      setShowImagePreview(false);
                      setPreviewMode('template');
                      setButtonText('Generate Image Preview');
                    }}
                    className="px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                    disabled={isGenerating}
                  >
                    🔄 Regenerate
                  </button>
                  <button
                    onClick={handleDownloadPDF}
                    className={`px-6 py-3 rounded-lg transition-colors ${
                      isGenerating 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : isSuccess ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
                    } text-white`}
                    disabled={isGenerating}
                  >
                    {buttonText}
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Footer */}
        <Footer/>
      </div>
    </>
  );
}