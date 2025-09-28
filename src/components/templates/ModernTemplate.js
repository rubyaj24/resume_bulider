import React from 'react';
import { HiEnvelope, HiPhone, HiMapPin, HiChevronRight } from 'react-icons/hi2';

const ModernTemplate = ({ resumeData }) => {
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
    <div className="bg-white text-gray-800 w-full max-w-[794px] mx-auto shadow-2xl min-h-[1123px] a4-format a4-container" id="resume-content" style={{width: '794px', minHeight: '1123px'}}>
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <h1 className="text-4xl font-bold mb-2">{fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-6 text-blue-100">
          {email && <span className="flex items-center gap-1"><HiEnvelope /> {email}</span>}
          {phone && <span className="flex items-center gap-1"><HiPhone /> {phone}</span>}
          {location?.city && location?.state && location?.country && (
            <span className="flex items-center gap-1">
              <HiMapPin /> {location.city}, {location.state}, {location.country}
            </span>
          )}
        </div>
      </div>

      <div className="p-6">
        {/* Professional Summary */}
        {summary && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-1 h-6 bg-blue-600 rounded"></div>
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg border-l-4 border-blue-600">
              {summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {experience && experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-blue-600 rounded"></div>
              Professional Experience
            </h2>
            {experience.map((job, index) => (
              <div key={index} className="mb-6 bg-gray-50 p-6 rounded-lg border-l-4 border-purple-500">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    {job.jobTitle}
                  </h3>
                  {job.duration && (
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {job.duration}
                    </span>
                  )}
                </div>
                <div className="text-purple-600 font-semibold mb-3">
                  <span>{job.companyName}</span>
                  {job.location && <span className="text-gray-500 ml-2">• {job.location}</span>}
                </div>
                {job.responsibilities && (
                  <div className="text-gray-700">
                    <ul className="space-y-1">
                      {job.responsibilities.split('\n').map((resp, i) => (
                        <li key={i} className="flex items-start gap-2">
                                                        <HiChevronRight className="text-blue-500 mt-1" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          {education && education.length > 0 && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-green-500 rounded"></div>
                Education
              </h2>
              {education.map((edu, index) => (
                <div key={index} className="mb-4 bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-green-700 font-medium">{edu.institution}</p>
                  {edu.graduationYear && <span className="text-gray-600 text-sm">{edu.graduationYear}</span>}
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {skills && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-orange-500 rounded"></div>
                Technical Skills
              </h2>
              <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                <p className="text-gray-700">{skills}</p>
              </div>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-red-500 rounded"></div>
                Languages
              </h2>
              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <div className="space-y-2">
                  {languages.map((lang, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="font-medium text-gray-800">{lang.language}</span>
                      <span className="text-red-600 text-sm">{lang.proficiency}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Hobbies */}
          {hobbies && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-pink-500 rounded"></div>
                Interests
              </h2>
              <div className="bg-pink-50 p-4 rounded-lg border-l-4 border-pink-500">
                <p className="text-gray-700">{hobbies}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModernTemplate;