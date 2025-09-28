import { Red_Hat_Display } from "next/font/google";
import Head from "next/head";
import { useState,useEffect } from "react";
import ToggleSwitch from "../components/ToggleSwitch";
import { useRouter } from "next/router";
import { saveResumeData, loadResumeData } from "../utils/storage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BsStars } from "react-icons/bs";
import { IoEyeSharp } from "react-icons/io5";
import { FaRegEdit } from "react-icons/fa";
import { HiArrowLeft } from "react-icons/hi2";
import LivePreview from "@/components/LivePreview";
import TemplateSelector from "@/components/TemplateSelector";

const redHatDisplay = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin"],
});

export default function ResumePage() {
  const router = useRouter();

  // State for toggles
  const [showExperience, setShowExperience] = useState(false);
  const [showEducation, setShowEducation] = useState(false);
  const [showSkills, setShowSkills] = useState(false);
  const [showHobbies, setShowHobbies] = useState(false);
  const [showLanguages, setShowLanguages] = useState(false);

  const [isLoaded, setIsLoaded] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // New state for live preview
  const [selectedTemplate, setSelectedTemplate] = useState('ats');
  const [showPreview, setShowPreview] = useState(false);

  // State for form inputs
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState({ city: "", state: "", country: "" });
  const [summary, setSummary] = useState("");
  const [experience, setExperience] = useState([{ jobTitle: "", companyName: "", location: "", duration: "", responsibilities: "" }]);
  const [education, setEducation] = useState([
    {
      degree: "",
      institution: "",
      graduationYear: ""
    }
  ]);

  const [skills, setSkills] = useState("");
  const [languages, setLanguages] = useState([
    { language: "", proficiency: "" }
  ]);

  const [hobbies, setHobbies] = useState("");

  // Validate form inputs
  const [errors, setErrors] = useState({});

  useEffect(() => {
    console.log('Loading data from secure storage...');
    const savedData = loadResumeData();
    
    setFullName(savedData.fullName);
    setEmail(savedData.email);
    setPhone(savedData.phone);
    setLocation(savedData.location);
    setSummary(savedData.summary);
    setExperience(savedData.experience);
    setEducation(savedData.education);
    setSkills(savedData.skills);
    setLanguages(savedData.languages);
    setHobbies(savedData.hobbies);
    
    // Load toggle states
    setShowExperience(savedData.showExperience);
    setShowEducation(savedData.showEducation);
    setShowSkills(savedData.showSkills);
    setShowLanguages(savedData.showLanguages);
    setShowHobbies(savedData.showHobbies);
    
    setIsLoaded(true);
  }, []);

  // Save data to secure storage whenever state changes
  useEffect(() => {
    if (!isLoaded) return;
    
    const dataToSave = {
      fullName,
      email,
      phone,
      location,
      summary,
      experience,
      education,
      skills,
      languages,
      hobbies,
      showExperience,
      showEducation,
      showSkills,
      showLanguages,
      showHobbies,
    };
    
    const success = saveResumeData(dataToSave);
    if (!success) {
      console.warn('Failed to save resume data');
    }
  }, [isLoaded, fullName, email, phone, location, summary, experience, education, skills, languages, hobbies, showExperience, showEducation, showSkills, showLanguages, showHobbies]);


  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  //This function generates a summary for the resume. Integrated with Gemini model using n8n webhook.
  const handleSummaryGeneration = async () => {
    setIsGenerating(true);
    const data = {
      fullName,
      email,
      phone,
      location,
      experience: showExperience ? experience : [],
      education: showEducation ? education : [],
      skills: showSkills ? skills : "",
      languages: showLanguages ? languages : [],
      hobbies: showHobbies ? hobbies : ""
    };
    
    if (!fullName || !email || !phone || location.city === "" || location.state === "" || location.country === "") {
      alert("Please fill in all required fields.");
      setIsGenerating(false);
      return;
    }
    try {
      const res = await fetch("http://localhost:5678/webhook/7c04288c-aee5-4df5-9f8f-6b0913c7cd46", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        const result = await res.json();
        if (Array.isArray(result) && result[0]?.content?.parts?.[0]?.text) {
          setSummary(result[0].content.parts[0].text);
        } else if (result?.text) {
          setSummary(result.text);
        } else {
          alert("Unexpected response format from Gemini model.");
        }
      } else {
        alert("Failed to generate summary. Please try again.");
      }
    } catch (err) {
      alert("Error connecting to Gemini model.");
    }
    setIsGenerating(false);
  };

  const handleSubmit = () => {
    const newErrors = {};
    if (!fullName) newErrors.fullName = "Full Name is required";
    if (!email) newErrors.email = "Email is required";
    if (!validateEmail(email)) newErrors.email = "Invalid email format";
    if (!phone) newErrors.phone = "Phone number is required";
    if (location.city === "") newErrors.city = "City is required";
    if (location.state === "") newErrors.state = "State is required";
    if (location.country === "") newErrors.country = "Country is required";
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const query = {
        fullName,
        email,
        phone,
        city: location.city,
        state: location.state,
        country: location.country,
        summary,
      };

      if (showExperience) {
        query.experience = JSON.stringify(experience);
      }

      if (showEducation) {
        query.education = JSON.stringify(education);
      }

      // Add skills if toggled on
      if (showSkills) {
        query.skills = skills;
      }

      if (showLanguages) {
        query.languages = JSON.stringify(languages);
      }

      if (showHobbies) {
        query.hobbies = hobbies;
      }

      // Add selected template to query
      query.template = selectedTemplate;

      router.push({
        pathname: '/preview',
        query: query,
      });
    }
    
  };

  // Helper function to check if an object has any meaningful content
  const hasContent = (obj, requiredFields) => {
    return requiredFields.some(field => obj[field] && obj[field].trim() !== '');
  };

  // Prepare resume data for preview - filter out empty entries
  const resumeData = {
    fullName,
    email,
    phone,
    location,
    summary,
    experience: showExperience ? experience.filter(exp => 
      hasContent(exp, ['jobTitle', 'companyName', 'location', 'duration', 'responsibilities'])
    ) : [],
    education: showEducation ? education.filter(edu => 
      hasContent(edu, ['degree', 'institution', 'graduationYear'])
    ) : [],
    skills: showSkills ? skills : '',
    languages: showLanguages ? languages.filter(lang => 
      hasContent(lang, ['language', 'proficiency'])
    ) : [],
    hobbies: showHobbies ? hobbies : '',
  };

  return (
    <>
      <Head>
        <title>Add info - Resume Builder</title>
      </Head>
      <div className={`${redHatDisplay.className} min-h-screen bg-gray-900 text-white`}>
        <Header />

        <main className="container mx-auto py-4 px-4 sm:py-8 sm:px-6 lg:px-8">
          {/* Header with preview toggle */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
            <h1 className="text-2xl font-bold mb-4 sm:mb-0">Resume Builder</h1>
            <div className="flex gap-3">
              <button
                className={`px-4 py-2 rounded text-sm font-medium transition ${
                  !showPreview 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                onClick={() => setShowPreview(false)}
              >
                <FaRegEdit className="inline-block mr-1" /> Edit
              </button>
              <button
                className={`px-4 py-2 rounded text-sm font-medium transition ${
                  showPreview 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                onClick={() => setShowPreview(true)}
              >
                <IoEyeSharp className="inline-block mr-1" /> Preview
              </button>
            </div>
          </div>
          
          <div className="flex flex-col xl:flex-row gap-6">
            {/* Form Section */}
            <div className={`${showPreview ? 'hidden xl:block xl:w-1/2' : 'w-full xl:w-1/2'}`}>
              <div className="bg-gray-900 shadow-lg rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-bold mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-400 rounded-md bg-gray-800 text-sm sm:text-base"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-400 rounded-md bg-gray-800 text-sm sm:text-base"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && (<p className="text-red-500 text-sm mt-1">{errors.email}</p>)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-400 rounded-md bg-gray-800 text-sm sm:text-base"
                  placeholder="+91 XXXXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {errors.phone && (<p className="text-red-500 text-sm mt-1">{errors.phone}</p>)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  City
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-400 rounded-md bg-gray-800 text-sm sm:text-base"
                  placeholder="City"
                  value={location.city}
                  onChange={(e) => setLocation({ ...location, city: e.target.value })}
                />
                {errors.city && (<p className="text-red-500 text-sm mt-1">{errors.city}</p>)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  State
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-800 text-sm sm:text-base"
                  placeholder="State"
                  value={location.state}
                  onChange={(e) => setLocation({ ...location, state: e.target.value })}
                />
                {errors.state && (<p className="text-red-500 text-sm mt-1">{errors.state}</p>)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Country
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-400 rounded-md bg-gray-800 text-sm sm:text-base"
                  placeholder="Country"
                  value={location.country}
                  onChange={(e) => setLocation({ ...location, country: e.target.value })}
                />
                {errors.country && (<p className="text-red-500 text-sm mt-1">{errors.country}</p>)}
              </div>
            </div>
          </div>

          <div className="bg-gray-900 shadow-lg rounded-lg p-4 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-bold mb-4">
              Professional Summary 
              <span className="block sm:inline sm:ml-2 mt-2 sm:mt-0">
                <span className="bg-gradient-to-tr from-purple-600 to-blue-700 rounded-2xl px-2 py-1 text-sm text-white">
                  v1.1.0
                </span> 
                <span className="text-gray-400 text-sm sm:text-lg block sm:inline mt-1 sm:mt-0 sm:ml-2">
                  Generate your summary using AI
                </span>
              </span>
            </h2>
            <div className="flex flex-col gap-2">
              <textarea
                className="w-full px-3 py-2 border border-gray-400 rounded-md h-32 bg-gray-800 text-sm sm:text-base"
                placeholder="Write a brief summary of your professional background and skills..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              ></textarea>
              <button
                type="button"
                className={`self-end px-3 sm:px-4 py-2 text-sm sm:text-base bg-gradient-to-tr from-purple-600 to-blue-700 rounded transition flex items-center justify-center ${isGenerating ? 'opacity-60 cursor-not-allowed' : 'hover:bg-green-700'}`}
                onClick={handleSummaryGeneration}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 sm:h-5 sm:w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                    </svg>
                    <span className="hidden sm:inline">Generating...</span>
                    <span className="sm:hidden">...</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-2"><BsStars /> Generate</span>
                )}
              </button>
              {errors.summary && (<p className="text-red-500 text-sm mt-1">{errors.summary}</p>)}
            </div>
          </div>

          {/* Experience Section */}
          <div className="bg-gray-900 shadow-lg rounded-lg p-4 sm:p-6 my-6 sm:my-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3">
              <h2 className="text-xl sm:text-2xl font-bold">Experience</h2>
              <ToggleSwitch
                isChecked={showExperience}
                onChange={() => setShowExperience(!showExperience)}
                label="Include Experience"
              />
            </div>

            {showExperience && (
              <div>
                {experience.map((exp, index) => (
                  <div key={index} className="mb-4 sm:mb-6">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Experience #{index + 1}</label>
                    <div className="space-y-3">
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base"
                        placeholder="Job Title"
                        value={exp.jobTitle}
                        onChange={(e) => {
                          const newExperience = [...experience];
                          newExperience[index].jobTitle = e.target.value;
                          setExperience(newExperience);
                        }}
                      />
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base"
                        placeholder="Company Name"
                        value={exp.companyName}
                        onChange={(e) => {
                          const newExperience = [...experience];
                          newExperience[index].companyName = e.target.value;
                          setExperience(newExperience);
                        }}
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base"
                          placeholder="Location"
                          value={exp.location}
                          onChange={(e) => {
                            const newExperience = [...experience];
                            newExperience[index].location = e.target.value;
                            setExperience(newExperience);
                          }}
                        />
                        <input
                          type="text"
                          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base"
                          placeholder="Duration"
                          value={exp.duration}
                          onChange={(e) => {
                            const newExperience = [...experience];
                            newExperience[index].duration = e.target.value;
                            setExperience(newExperience);
                          }}
                        />
                      </div>
                      <textarea
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base h-24 sm:h-32"
                        placeholder="Describe your responsibilities and achievements..."
                        value={exp.responsibilities}
                        onChange={(e) => {
                          const newExperience = [...experience];
                          newExperience[index].responsibilities = e.target.value;
                          setExperience(newExperience);
                        }}
                      ></textarea>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="mt-2 px-3 sm:px-4 py-2 text-sm sm:text-base bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                  onClick={() => setExperience([...experience, { jobTitle: '', companyName: '', location: '', duration: '', responsibilities: '' }])}
                >
                  + Add Experience
                </button>
              </div>
            )}
          </div>

          {/* Education Section */}
          <div className="bg-gray-900 shadow-lg rounded-lg p-4 sm:p-6 my-6 sm:my-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3">
              <h2 className="text-xl sm:text-2xl font-bold">Education</h2>
              <ToggleSwitch
                isChecked={showEducation}
                onChange={() => setShowEducation(!showEducation)}
              />
            </div>

            {showEducation && (
              <div>
                {education.map((edu, index) => (
                  <div key={index} className="mb-4 sm:mb-6">
                    <div className="space-y-3">
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base"
                        placeholder="Degree"
                        value={edu.degree}
                        onChange={(e) => {
                          const newEducation = [...education];
                          newEducation[index].degree = e.target.value;
                          setEducation(newEducation);
                        }}
                      />
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base"
                        placeholder="Institution"
                        value={edu.institution}
                        onChange={(e) => {
                          const newEducation = [...education];
                          newEducation[index].institution = e.target.value;
                          setEducation(newEducation);
                        }}
                      />
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base"
                        placeholder="Graduation Year"
                        value={edu.graduationYear}
                        onChange={(e) => {
                          const newEducation = [...education];
                          newEducation[index].graduationYear = e.target.value;
                          setEducation(newEducation);
                        }}
                      />
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="mt-2 px-3 sm:px-4 py-2 text-sm sm:text-base bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                  onClick={() => setEducation([...education, { degree: '', institution: '', graduationYear: '' }])}
                >
                  + Add Education
                </button>
              </div>
            )}
          </div>

          {/* Skills Section */}
          <div className="bg-gray-900 shadow-lg rounded-lg p-4 sm:p-6 my-6 sm:my-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3">
              <h2 className="text-xl sm:text-2xl font-bold">Skills</h2>
              <ToggleSwitch
                isChecked={showSkills}
                onChange={() => setShowSkills(!showSkills)}
              />
            </div>

            {showSkills && (
              <div>
                <textarea
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base h-24 sm:h-32"
                  placeholder="List your skills (e.g., JavaScript, Project Management, Photoshop)"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                ></textarea>
              </div>
            )}
          </div>

          {/* Languages Section */}
          <div className="bg-gray-900 shadow-lg rounded-lg p-4 sm:p-6 my-6 sm:my-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3">
              <h2 className="text-xl sm:text-2xl font-bold">Languages</h2>
              <ToggleSwitch
                isChecked={showLanguages}
                onChange={() => setShowLanguages(!showLanguages)}
              />
            </div>
            
            {showLanguages && (
              <div>
                {languages.map((lang, index) => (
                  <div key={index} className="mb-4 sm:mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base"
                        placeholder="Language"
                        value={lang.language}
                        onChange={(e) => {
                          const newLanguages = [...languages];
                          newLanguages[index].language = e.target.value;
                          setLanguages(newLanguages);
                        }}
                      />
                      <select 
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base"
                        value={lang.proficiency}
                        onChange={(e) => {
                          const newLanguages = [...languages];
                          newLanguages[index].proficiency = e.target.value;
                          setLanguages(newLanguages);
                        }}
                      >
                        <option value="">-- Proficiency --</option>
                        <option value="native">Native</option>
                        <option value="fluent">Fluent</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="basic">Basic</option>
                      </select>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="mt-2 px-3 sm:px-4 py-2 text-sm sm:text-base bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                  onClick={() => setLanguages([...languages, { language: '', proficiency: '' }])}
                >
                  + Add Language
                </button>
              </div>
            )}
          </div>

          {/* Hobbies Section */}
          <div className="bg-gray-900 shadow-lg rounded-lg p-4 sm:p-6 my-6 sm:my-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3">
              <h2 className="text-xl sm:text-2xl font-bold">Hobbies</h2>
              <ToggleSwitch
                isChecked={showHobbies}
                onChange={() => setShowHobbies(!showHobbies)}
              />
            </div>

            {showHobbies && (
              <div>
                <textarea
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm sm:text-base h-20 sm:h-24"
                  placeholder="List your hobbies and interests"
                  value={hobbies}
                  onChange={(e) => setHobbies(e.target.value)}
                ></textarea>
              </div>
            )}
            </div>
            </div>

            {/* Preview Section */}
            <div className={`${!showPreview ? 'hidden xl:block xl:w-1/2' : 'w-full xl:w-1/2'}`}>
              <div className="sticky top-4">
                {/* Template Selector */}
                <TemplateSelector 
                  selectedTemplate={selectedTemplate}
                  onTemplateChange={setSelectedTemplate}
                />
                
                {/* Live Preview */}
                <div className="mt-4 h-screen overflow-hidden">
                  <LivePreview 
                    resumeData={resumeData}
                    selectedTemplate={selectedTemplate}
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 p-4">
          <button 
            className="w-full sm:w-auto px-4 py-2 text-sm sm:text-base bg-gray-600 text-white rounded hover:bg-gray-500 transition"
            onClick={() => router.back()}
          >
            <HiArrowLeft className="inline-block mr-1" /> Home
          </button>
          <button 
            className="w-full sm:w-auto px-4 py-2 text-sm sm:text-base bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            onClick={() => handleSubmit()}
          >
            Export Resume
          </button>
        </div>

        <Footer />
      </div>
    </>
  );
}