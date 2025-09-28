import React from 'react';
import { HiDocumentText, HiDocument, HiSparkles } from 'react-icons/hi2';
import { HiColorSwatch } from 'react-icons/hi';

const TemplateSelector = ({ selectedTemplate, onTemplateChange }) => {
  const templates = [
    {
      id: 'ats',
      name: 'ATS Friendly',
      description: 'Clean, simple layout optimized for Applicant Tracking Systems',
      icon: HiDocumentText,
      features: ['ATS Compatible', 'Clean Layout', 'Professional']
    },
    {
      id: 'modern',
      name: 'Modern',
      description: 'Colorful, contemporary design with visual elements',
      icon: HiColorSwatch,
      features: ['Colorful', 'Visual Elements', 'Contemporary']
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional, formal layout with serif fonts',
      icon: HiDocument,
      features: ['Traditional', 'Formal', 'Serif Fonts']
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Unique sidebar layout with bold colors',
      icon: HiSparkles,
      features: ['Unique Layout', 'Bold Colors', 'Creative Design']
    }
  ];

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h3 className="text-lg font-semibold text-white mb-4">Choose Template 
        <span className="block sm:inline sm:ml-2 mt-2 sm:mt-0">
            <span className="bg-gradient-to-tr from-purple-600 to-blue-700 rounded-2xl px-2 py-1 text-sm text-white">v1.2.0</span> 
        </span>
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`p-4 rounded-lg cursor-pointer transition-all duration-200 border-2 ${
              selectedTemplate === template.id
                ? 'border-blue-500 bg-blue-50 text-gray-900'
                : 'border-gray-600 bg-gray-700 text-white hover:bg-gray-600'
            }`}
            onClick={() => onTemplateChange(template.id)}
          >
            <div className="flex items-start gap-3">
              <template.icon className="text-2xl" />
              <div className="flex-1">
                <h4 className="font-semibold mb-1">{template.name}</h4>
                <p className={`text-sm mb-2 ${
                  selectedTemplate === template.id ? 'text-gray-700' : 'text-gray-300'
                }`}>
                  {template.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {template.features.map((feature, index) => (
                    <span
                      key={index}
                      className={`text-xs px-2 py-1 rounded ${
                        selectedTemplate === template.id
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-600 text-gray-300'
                      }`}
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;