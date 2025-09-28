import React from 'react';
import ATSTemplate from './templates/ATSTemplate';
import ModernTemplate from './templates/ModernTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import CreativeTemplate from './templates/CreativeTemplate';

const LivePreview = ({ resumeData, selectedTemplate = 'ats' }) => {
  const templates = {
    ats: ATSTemplate,
    modern: ModernTemplate,
    classic: ClassicTemplate,
    creative: CreativeTemplate,
  };

  const TemplateComponent = templates[selectedTemplate];

  if (!TemplateComponent) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
        <p className="text-gray-500">Template not found</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-auto bg-gray-100 p-4 rounded-lg">
      <div className="flex justify-center">
        <div className="transform scale-75 origin-top shadow-lg">
          <TemplateComponent resumeData={resumeData} />
        </div>
      </div>
    </div>
  );
};

export default LivePreview;