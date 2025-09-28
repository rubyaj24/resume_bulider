import React from 'react';

const PDFPreview = ({ resumeData }) => {
  const {
    fullName,
    email,
    phone,
    location,
    summary,
    experience = [],
    education = [],
    skills,
    languages = [],
    hobbies,
  } = resumeData;

  return (
    <div className="bg-white text-black p-8 w-full max-w-[794px] mx-auto shadow-lg min-h-[1123px] font-serif" 
         style={{width: '794px', minHeight: '1123px', fontSize: '12px', lineHeight: '1.4'}}>
      
      {/* Header */}
      <div className="text-center mb-8 border-b-2 border-black pb-4">
        <h1 className="text-2xl font-bold mb-3">{fullName || 'Your Name'}</h1>
        <div className="text-sm space-y-1">
          {email && <div>Email: {email}</div>}
          {phone && <div>Phone: {phone}</div>}
          {location?.city && location?.state && location?.country && (
            <div>Location: {location.city}, {location.state}, {location.country}</div>
          )}
        </div>
      </div>

      {/* Professional Summary */}
      {summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold border-b border-gray-400 pb-1 mb-3">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-justify leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold border-b border-gray-400 pb-1 mb-4">
            PROFESSIONAL EXPERIENCE
          </h2>
          {experience.map((job, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold">{job.jobTitle}</h3>
                {job.duration && <span className="text-sm italic">{job.duration}</span>}
              </div>
              <div className="font-semibold mb-2">
                {job.companyName}
                {job.location && <span className="text-gray-600"> | {job.location}</span>}
              </div>
              {job.responsibilities && (
                <div className="text-sm">
                  {job.responsibilities.split('\n').map((resp, i) => (
                    resp.trim() && (
                      <div key={i} className="mb-1 flex">
                        <span className="mr-2">•</span>
                        <span>{resp.trim()}</span>
                      </div>
                    )
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold border-b border-gray-400 pb-1 mb-4">
            EDUCATION
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold">{edu.degree}</h3>
                  <p className="italic">{edu.institution}</p>
                </div>
                {edu.graduationYear && (
                  <span className="font-semibold">{edu.graduationYear}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        {/* Skills */}
        {skills && (
          <div className="mb-6">
            <h2 className="text-lg font-bold border-b border-gray-400 pb-1 mb-3">
              TECHNICAL SKILLS
            </h2>
            <p className="text-sm">{skills}</p>
          </div>
        )}

        {/* Languages */}
        {languages && languages.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold border-b border-gray-400 pb-1 mb-3">
              LANGUAGES
            </h2>
            <div className="text-sm space-y-1">
              {languages.map((lang, index) => (
                <div key={index} className="flex justify-between">
                  <span>{lang.language}</span>
                  {lang.proficiency && <span className="italic">{lang.proficiency}</span>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Hobbies */}
      {hobbies && (
        <div className="mb-6">
          <h2 className="text-lg font-bold border-b border-gray-400 pb-1 mb-3">
            INTERESTS
          </h2>
          <p className="text-sm">{hobbies}</p>
        </div>
      )}
    </div>
  );
};

export default PDFPreview;