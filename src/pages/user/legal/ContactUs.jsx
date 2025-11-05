import React from "react";

export default function ContactUs() {
    return (

        <>
            <section className="relative overflow-hidden text-white rounded-lg p-8 shadow-lg transform transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl bg-gradient-to-r from-blue-900 via-indigo-700 to-cyan-600 ">

                <h2 className="text-2xl font-bold mb-3">11. Contact Us</h2>
                <div className="space-y-2">
                    <p className="transition-colors duration-300 hover:text-blue-200">
                        📧 support@plottingwala.com
                    </p>
                    <p className="transition-colors duration-300 hover:text-blue-200">
                        📞 +91 9876543210
                    </p>
                    <p className="text-sm text-blue-200 italic">
                        Our privacy officer will respond within 7 working days.
                    </p>
                </div>
            </section>


            <p className="text-sm text-gray-600 mt-10 text-center pb-16 md:pb-20">
                Last updated: August 11, 2025
            </p>
        </>
    )
}