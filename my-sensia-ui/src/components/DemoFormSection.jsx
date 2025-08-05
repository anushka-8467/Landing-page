import React, { useState } from 'react';

// Main application component
function App() {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // This is where you would handle the form submission, e.g., an API call.
        console.log('Demo Request Submitted:', { email });
        
        // Clear the input field after submission.
        setEmail('');
    };

    return (
        // This is the absolute key to centering. We use a combination of 
        // flexbox utilities on a container that takes up the full viewport height.
        // - min-h-screen: Ensures the container is at least the height of the screen.
        // - flex: Enables flexbox.
        // - items-center: Vertically aligns the content.
        // - justify-center: Horizontally aligns the content.
        <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
            
            {/* This is the main content card. It is now a direct child of the 
                full-page flex container, guaranteeing it will be centered.
            */}
            <div className="max-w-4xl w-full bg-white p-8 rounded-2xl shadow-xl">
                
                {/* The content inside the card is now centered using a single 
                    'text-center' class, which centers block-level elements and text.
                */}
                <div className="text-center">

                    {/* Request a demo section with a limited width */}
                    <div className="w-full max-w-sm mx-auto mb-16">
                        <form className="w-full" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="email" className="sr-only">Enter your E-mail</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-md border-gray-300 px-4 py-3 placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
                                    placeholder="Enter your E-mail"
                                />
                            </div>
                            <div className="mt-4">
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleSubmit(e);
                                    }}
                                    className="text-gray-600 underline text-sm hover:text-gray-900 transition-colors duration-200"
                                >
                                    Request a demo
                                </a>
                            </div>
                        </form>
                        <p className="mt-4 text-sm text-gray-500">
                            Test your free demo without any payment form
                        </p>
                    </div>

                    {/* Descriptive text section */}
                    <div className="w-full max-w-lg mx-auto">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Your Centralized Project Command Center
                        </h2>
                        <p className="mt-4 text-lg text-gray-600">
                            The woodls dashboard is designed to give you a clear, comprehensive overview of all your projects at a glance. It's your personal command center for effortless project management, allowing you to track progress, monitor key metrics, and access actionable insights.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
