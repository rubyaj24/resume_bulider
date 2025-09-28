import React from 'react';
import { HiEnvelope, HiPhone, HiMapPin, HiBolt, HiGlobeAlt, HiPaintBrush, HiChevronRight } from 'react-icons/hi2';

const CreativeTemplate = ({ resumeData }) => {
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
    <div className="bg-gray-900 text-white w-full max-w-[794px] mx-auto shadow-2xl min-h-[1123px] a4-format a4-container" id="resume-content" style={{width: '794px', minHeight: '1123px'}}>
      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-1/3 bg-gradient-to-b from-purple-600 to-indigo-800 p-6">
          {/* Profile */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{fullName || 'Your Name'}</h1>
            <div className="w-12 h-1 bg-yellow-400 mb-4"></div>
            <div className="space-y-3 text-purple-100">
              {email && (
                <div className="flex items-center gap-2">
                  <HiEnvelope className="text-yellow-400" />
                  <span className="text-sm">{email}</span>
                </div>
              )}
              {phone && (
                <div className="flex items-center gap-2">
                  <HiPhone className="text-yellow-400" />
                  <span className="text-sm">{phone}</span>
                </div>
              )}
              {location?.city && location?.state && location?.country && (
                <div className="flex items-center gap-2">
                  <HiMapPin className="text-yellow-400" />
                  <span className="text-sm">{location.city}, {location.state}, {location.country}</span>
                </div>
              )}
            </div>
          </div>

          {/* Skills */}
          {skills && (
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <HiBolt className="text-yellow-400" />
                Technical Skills
              </h3>
              <div className="text-purple-100 text-sm leading-relaxed">
                {skills.split(',').map((skill, index) => (
                  <div key={index} className="mb-2 bg-purple-700 bg-opacity-50 p-2 rounded">
                    {skill.trim()}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <HiGlobeAlt className="text-yellow-400" />
                Languages
              </h3>
              <div className="space-y-3">
                {languages.map((lang, index) => (
                  <div key={index} className="bg-purple-700 bg-opacity-50 p-3 rounded">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white font-medium">{lang.language}</span>
                      <span className="text-yellow-400 text-sm">{lang.proficiency}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hobbies */}
          {hobbies && (
            <div className="mb-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <HiPaintBrush className="text-yellow-400" />
                Interests
              </h3>
              <p className="text-purple-100 text-sm leading-relaxed">{hobbies}</p>
            </div>
          )}
        </div>

        {/* Right Content */}
        <div className="w-2/3 bg-white text-gray-800 p-6">
          {/* Professional Summary */}
          {summary && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-2 h-6 bg-gradient-to-b from-purple-600 to-indigo-600 rounded"></div>
                About Me
              </h2>
              <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg border-l-4 border-purple-600">
                {summary}
              </p>
            </div>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <div className="w-2 h-6 bg-gradient-to-b from-purple-600 to-indigo-600 rounded"></div>
                Experience
              </h2>
              {experience.map((job, index) => (
                <div key={index} className="mb-6 relative">
                  <div className="absolute left-0 top-2 w-3 h-3 bg-purple-600 rounded-full"></div>
                  <div className="ml-6 bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900">
                        {job.jobTitle}
                      </h3>
                      {job.duration && (
                        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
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
                              <HiChevronRight className="text-purple-500 mt-1 text-sm" />
                              <span className="text-sm">{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-2 h-6 bg-gradient-to-b from-purple-600 to-indigo-600 rounded"></div>
                Education
              </h2>
              {education.map((edu, index) => (
                <div key={index} className="mb-4 bg-gray-50 p-4 rounded-lg border-l-4 border-indigo-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {edu.degree}
                      </h3>
                      <p className="text-indigo-600 font-medium">{edu.institution}</p>
                    </div>
                    {edu.graduationYear && (
                      <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
                        {edu.graduationYear}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;