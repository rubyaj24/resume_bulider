import React from 'react';

const ClassicTemplate = ({ resumeData }) => {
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
    <div className="bg-white text-black p-6 w-full max-w-[794px] mx-auto shadow-lg font-serif min-h-[1123px] a4-format a4-container" id="resume-content" style={{width: '794px', minHeight: '1123px'}}>
      {/* Header */}
      <div className="text-center mb-8 border-b-2 border-gray-800 pb-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{fullName || 'Your Name'}</h1>
        <div className="text-gray-700 space-y-1">
          <div className="flex justify-center flex-wrap gap-8">
            {email && <span>{email}</span>}
            {phone && <span>{phone}</span>}
            {location?.city && location?.state && location?.country && (
              <span>{location.city}, {location.state}, {location.country}</span>
            )}
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      {summary && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3 text-center uppercase tracking-wide border-b border-gray-400 pb-2">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed text-justify italic">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 text-center uppercase tracking-wide border-b border-gray-400 pb-2">
            Professional Experience
          </h2>
          {experience.map((job, index) => (
            <div key={index} className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-900">
                  {job.jobTitle}
                </h3>
                {job.duration && <span className="text-gray-600 italic">{job.duration}</span>}
              </div>
              <div className="text-gray-700 mb-3 font-semibold">
                <span>{job.companyName}</span>
                {job.location && <span className="text-gray-500"> | {job.location}</span>}
              </div>
              {job.responsibilities && (
                <div className="text-gray-700 text-justify">
                  <ul className="space-y-2">
                    {job.responsibilities.split('\n').map((resp, i) => (
                      <li key={i} className="relative pl-6">
                        <span className="absolute left-0 top-1">•</span>
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 text-center uppercase tracking-wide border-b border-gray-400 pb-2">
            Education
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-700 italic">{edu.institution}</p>
                </div>
                {edu.graduationYear && <span className="text-gray-600 font-semibold">{edu.graduationYear}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Skills */}
        {skills && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 text-center uppercase tracking-wide border-b border-gray-400 pb-2">
              Technical Skills
            </h2>
            <div className="text-gray-700 text-center">
              <p>{skills}</p>
            </div>
          </div>
        )}

        {/* Languages */}
        {languages && languages.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 text-center uppercase tracking-wide border-b border-gray-400 pb-2">
              Languages
            </h2>
            <div className="text-gray-700 space-y-2">
              {languages.map((lang, index) => (
                <div key={index} className="flex justify-between">
                  <span className="font-medium">{lang.language}</span>
                  <span className="italic">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Hobbies */}
      {hobbies && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 text-center uppercase tracking-wide border-b border-gray-400 pb-2">
            Personal Interests
          </h2>
          <p className="text-gray-700 text-center italic">{hobbies}</p>
        </div>
      )}
    </div>
  );
};

export default ClassicTemplate;