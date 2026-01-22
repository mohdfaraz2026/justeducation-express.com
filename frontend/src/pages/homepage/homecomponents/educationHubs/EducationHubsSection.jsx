import React from 'react';
import HubCard from './HubCard';
import SectionHeader from './SectionHeader';
import { educationHubs } from '../../../../data/educationHubs';

const EducationHubsSection = () => {
    return (
        <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

            <div className="container mx-auto px-1 max-w-7xl relative z-10">
                <SectionHeader />

                {/* Hubs Grid - 2 columns layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Row 1 */}
                    <HubCard hub={educationHubs.coreHubs} />
                    <HubCard hub={educationHubs.skillCareer} />

                    {/* Row 2 */}
                    <HubCard hub={educationHubs.techModern} />
                    <HubCard hub={educationHubs.creativeOther} />

                    {/* Row 3 - Centered */}
                    <div className="lg:col-span-2 lg:max-w-2xl lg:mx-auto">
                        <HubCard hub={educationHubs.studentSupport} />
                    </div>
                </div>


            </div>
        </section>
    );
};

export default EducationHubsSection;
