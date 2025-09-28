import React from 'react';

const ATSTemplate = ({ resumeData }) => {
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
    <div className="bg-white text-black p-6 w-full max-w-[794px] mx-auto shadow-lg min-h-[1123px] a4-format a4-container" id="resume-content" style={{width: '794px', minHeight: '1123px'}}>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{fullName || 'Your Name'}</h1>
        <div className="text-gray-700 space-y-1">
          <div className="flex flex-wrap gap-4">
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
        <div className="mb-6 avoid-page-break">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-gray-700 leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-6 avoid-page-break">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            PROFESSIONAL EXPERIENCE
          </h2>
          {experience.map((job, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-semibold text-gray-900">
                  {job.jobTitle}
                </h3>
                {job.duration && <span className="text-gray-600 text-sm">{job.duration}</span>}
              </div>
              <div className="text-gray-700 mb-2">
                <span className="font-medium">{job.companyName}</span>
                {job.location && <span> - {job.location}</span>}
              </div>
              {job.responsibilities && (
                <div className="text-gray-700">
                  <ul className="list-disc list-inside space-y-1">
                    {job.responsibilities.split('\n').map((resp, i) => (
                      <li key={i}>{resp}</li>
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
        <div className="mb-6 avoid-page-break">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            EDUCATION
          </h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-700">{edu.institution}</p>
                </div>
                {edu.graduationYear && <span className="text-gray-600">{edu.graduationYear}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            TECHNICAL SKILLS
          </h2>
          <p className="text-gray-700">{skills}</p>
        </div>
      )}

      {/* Languages */}
      {languages && languages.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            LANGUAGES
          </h2>
          <div className="text-gray-700">
            {languages.map((lang, index) => (
              <span key={index} className="inline-block mr-4 mb-1">
                {lang.language} - {lang.proficiency}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Hobbies */}
      {hobbies && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-gray-300 pb-1">
            INTERESTS
          </h2>
          <p className="text-gray-700">{hobbies}</p>
        </div>
      )}
    </div>
  );
};

export default ATSTemplate;