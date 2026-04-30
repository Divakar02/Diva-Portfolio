import React from "react";
import { Briefcase, MapPin, Calendar, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";

const Career = () => {
    const experienceData = [
    {
        id: 1,
        role: "SAP Analyst (Offer Received)",
        company: "Kaar Technologies",
        location: "Chennai, India",
        duration: "2026 - Present",
        type: "Full Time",
        status: "upcoming",
        description:
        "Received offer for SAP Analyst role. Will work on SAP implementations, enterprise systems, and business process optimization.",
        color: "from-green-600 to-emerald-700",
    },
    {
        id: 2,
        role: "SPOC (Captain)",
        company: "Kaar Technologies - Campus Program",
        location: "SMVEC, Puducherry",
        duration: "2025 - Present",
        type: "Leadership",
        status: "ongoing",
        description:
        "Serving as Single Point of Contact between Kaar Technologies and students. Managing communication, organizing events, and mentoring peers.",
        color: "from-blue-600 to-cyan-600",
    },
    {
        id: 3,
        role: "Python Full Stack Developer Intern",
        company: "EduSkills (AICTE Virtual Internship)",
        location: "Remote",
        duration: "April 2025 - June 2025",
        type: "Internship",
        status: "completed",
        description:
        "Completed a 10-week AICTE virtual internship focused on Python full stack development. Gained hands-on experience in backend development, web technologies, and real-world project implementation.",
        color: "from-purple-600 to-pink-600",
    },
    ];

  return (
    <div className="min-h-screen py-12 px-4 relative">
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          .fadeInUp {
            animation: fadeInUp 0.8s ease-out both;
          }

          .timeline-line {
            background: linear-gradient(to bottom, rgb(59,130,246), rgb(139,92,246), rgb(236,72,153));
          }
        `}
      </style>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1
            className="text-4xl md:text-6xl font-black mb-6"
            style={{
              background:
                "linear-gradient(135deg, #FFFFFF 0%, #00BFFF 25%, #915EFF 50%, #00BFFF 75%, #FFFFFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundSize: "200% 200%",
              animation: "gradient 3s ease infinite",
            }}
          >
            Work Experience
          </h1>

          <p className="text-gray-300 max-w-2xl mx-auto">
            My professional journey, leadership roles, and upcoming opportunities
            in the tech industry.
          </p>

          <div className="w-28 h-1 bg-gradient-to-r from-[#00BFFF] via-[#915EFF] to-[#00BFFF] mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="hidden md:block relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 timeline-line h-full rounded-full" />

          <div className="space-y-12">
            {experienceData.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                } fadeInUp`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Dot */}
                <div
                  className={`absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r ${exp.color} rounded-full border-4 border-gray-900`}
                />

                {/* Card */}
                <div
                  className={`w-5/12 ${
                    index % 2 === 0 ? "mr-8" : "ml-8"
                  }`}
                >
                  <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden shadow-lg hover:shadow-xl transition-all">
                    {/* Header */}
                    <div
                      className={`bg-gradient-to-r ${exp.color} p-5 text-white`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs px-3 py-1 bg-white/20 rounded-full">
                          {exp.status}
                        </span>
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold">{exp.role}</h3>
                    </div>

                    {/* Body */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-blue-400" />
                        <span className="text-gray-300">{exp.company}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-400" />
                        <span className="text-gray-300">{exp.location}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-blue-400" />
                        <span className="text-gray-300">{exp.duration}</span>
                      </div>

                      <p className="text-sm text-gray-400 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile View */}
        <div className="md:hidden space-y-6">
          {experienceData.map((exp, index) => (
            <div key={exp.id} className="fadeInUp">
              <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
                <div className={`bg-gradient-to-r ${exp.color} p-4 text-white`}>
                  <h3 className="font-bold text-sm">{exp.role}</h3>
                  <p className="text-xs">{exp.duration}</p>
                </div>

                <div className="p-4 space-y-2 text-sm">
                  <p className="text-gray-300">{exp.company}</p>
                  <p className="text-gray-400">{exp.location}</p>
                  <p className="text-gray-500">{exp.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Career, "career");