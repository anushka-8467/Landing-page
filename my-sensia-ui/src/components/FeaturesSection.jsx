import React, { useState } from 'react';
import { LayoutDashboard, Activity, Users } from 'lucide-react';

/**
 * A reusable component for the feature cards shown in the screenshot.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.icon - The icon to display.
 * @param {string} props.title - The title of the feature.
 * @param {string} props.description - The description of the feature.
 * @param {function} props.onClick - The function to call when the button is clicked.
 */
const FeatureCard = ({ icon, title, description, onClick }) => (
    <div className="bg-white rounded-2xl shadow-lg p-8 text-center flex flex-col justify-between">
        <div className="mb-6 flex justify-center">{icon}</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 mb-6 flex-grow">{description}</p>
        <button
            onClick={onClick}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
        >
            Learn More
        </button>
    </div>
);

/**
 * A reusable component for the detailed feature views.
 * @param {object} props - The component props.
 * @param {function} props.onBack - The function to call to go back to the main view.
 * @param {string} props.title - The title of the detailed view.
 * @param {React.ReactNode} props.icon - The icon to display.
 * @param {string} props.description - The description of the detailed view.
 * @param {string[]} props.features - An array of bullet points for the features.
 */
const FeatureDetails = ({ onBack, title, icon, description, features }) => (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center text-emerald-500 hover:text-emerald-600 mb-8 font-semibold">
            &larr; Back to Features
        </button>
        <div className="flex flex-col md:flex-row items-center gap-8">
            {icon}
            <div>
                <h2 className="text-4xl font-extrabold text-gray-800 mb-4">{title}</h2>
                <p className="text-gray-600 text-lg mb-6">{description}</p>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                    {features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
);

/**
 * The main FeatureSection component that manages its own state and content.
 * This component will replace the entire content of your FeatureSection.jsx file.
 */
const FeatureSection = () => {
    // State to keep track of the current view: 'main', 'centralized', 'realtime', or 'collaborative'.
    const [currentView, setCurrentView] = useState('main');

    // Function to navigate back to the main feature cards view.
    const handleBackClick = () => {
        setCurrentView('main');
    };

    // Conditional rendering based on the currentView state.
    // It returns the appropriate JSX for the current view.
    const renderContent = () => {
        switch (currentView) {
            case 'main':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-4">
                        <FeatureCard
                            icon={<LayoutDashboard size={48} className="text-emerald-500" />}
                            title="Centralized Project Hub"
                            description="Keep all your project details, documents, and communications in one organized place."
                            onClick={() => setCurrentView('centralized')}
                        />
                        <FeatureCard
                            icon={<Activity size={48} className="text-emerald-500" />}
                            title="Real-time Progress Tracking"
                            description="Monitor project milestones and task completion with intuitive dashboards and reports."
                            onClick={() => setCurrentView('realtime')}
                        />
                        <FeatureCard
                            icon={<Users size={48} className="text-emerald-500" />}
                            title="Collaborative Tools"
                            description="Facilitate seamless teamwork with integrated messaging, file sharing, and commenting."
                            onClick={() => setCurrentView('collaborative')}
                        />
                    </div>
                );
            case 'centralized':
                return (
                    <FeatureDetails
                        onBack={handleBackClick}
                        title="Centralized Project Hub"
                        icon={<LayoutDashboard size={80} className="text-emerald-500 mb-4 md:mb-0" />}
                        description="The Centralized Project Hub is the core of our platform, providing a single source of truth for all your project-related information. Say goodbye to scattered files and long email threads. Everything you need is organized and easily accessible."
                        features={[
                            "Store project files, documents, and assets securely.",
                            "Manage project timelines and key milestones.",
                            "Facilitate team discussions and share updates in a single, dedicated channel.",
                            "Access a comprehensive history of all project changes and activities.",
                        ]}
                    />
                );
            case 'realtime':
                return (
                    <FeatureDetails
                        onBack={handleBackClick}
                        title="Real-time Progress Tracking"
                        icon={<Activity size={80} className="text-emerald-500 mb-4 md:mb-0" />}
                        description="Gain immediate insights into your project's health and progress. Our real-time dashboards give you a clear, visual representation of what's on track, what's falling behind, and who's responsible."
                        features={[
                            "Visualize project timelines with interactive Gantt charts.",
                            "Monitor task completion rates and team workload.",
                            "Generate custom reports to share with stakeholders.",
                            "Receive automated notifications for critical project events.",
                        ]}
                    />
                );
            case 'collaborative':
                return (
                    <FeatureDetails
                        onBack={handleBackClick}
                        title="Collaborative Tools"
                        icon={<Users size={80} className="text-emerald-500 mb-4 md:mb-0" />}
                        description="Our platform is built for teamwork. We provide powerful tools that break down communication barriers and empower your team to work together seamlessly, no matter where they are."
                        features={[
                            "Instant messaging and group chats for quick communication.",
                            "Integrated file sharing with version control.",
                            "Leave comments directly on documents and tasks for contextual feedback.",
                            "Assign tasks and track progress with a shared to-do list.",
                        ]}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            {renderContent()}
        </div>
    );
};

export default FeatureSection;
