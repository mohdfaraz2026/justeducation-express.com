import { FaCalendarAlt, FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa';

const ContactSidebar = ({ onVisitSchedule, onEnquire, onWhatsApp, phone, college }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 w-full">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-extrabold text-[#0B3C5D]">Contact</h3>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                    Verified
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <button
                    className="flex items-center justify-center gap-2 bg-[#0B3C5D] text-white font-semibold py-2.5 rounded-xl shadow-sm hover:bg-[#072a3f] transition"
                    onClick={onVisitSchedule}
                >
                    <FaCalendarAlt /> Visit
                </button>
                <button
                    className="flex items-center justify-center gap-2 bg-green-600 text-white font-semibold py-2.5 rounded-xl shadow-sm hover:bg-green-700 transition"
                    onClick={onWhatsApp}
                >
                    <FaWhatsapp /> WhatsApp
                </button>

                <button
                    className="col-span-2 flex items-center justify-center gap-2 bg-[#F57C00] text-white font-semibold py-2.5 rounded-xl shadow-sm hover:bg-[#E67300] transition"
                    onClick={onEnquire}
                >
                    <FaEnvelope /> Enquire Now
                </button>

                {phone && (
                    <a
                        href={`tel:${phone}`}
                        className="col-span-2 flex items-center justify-center gap-2 bg-white text-[#0B3C5D] font-semibold py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition"
                    >
                        <FaPhone /> Call {phone}
                    </a>
                )}
            </div>

            <div className="text-center text-gray-600 text-sm mt-4">
                <span className="px-2 py-1 rounded bg-gray-100 text-gray-800 font-semibold mr-1">12 people</span>
                recently enquired
            </div>

            {/* Global Rankings */}
            <div className="mt-5 pt-5 border-t border-gray-200">
                <h3 className="text-lg font-extrabold text-[#0B3C5D] mb-3">Global Rankings</h3>
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl p-4 text-white">
                        <p className="text-2xl font-bold mb-1">#{college?.rankings?.worldRank || 'N/A'}</p>
                        <p className="text-sm opacity-90">World Rank</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-400 to-green-500 rounded-xl p-4 text-white">
                        <p className="text-2xl font-bold mb-1">{college?.rankings?.qsRank || 'N/A'}</p>
                        <p className="text-sm opacity-90">QS Rank</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl p-4 text-white">
                        <p className="text-2xl font-bold mb-1">{college?.rankings?.timesRank || 'N/A'}</p>
                        <p className="text-sm opacity-90">Times Rank</p>
                    </div>
                    <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-xl p-4 text-white">
                        <p className="text-2xl font-bold mb-1">{college?.rankings?.qsAsiaRank || 'N/A'}</p>
                        <p className="text-sm opacity-90">QS Asia Rank</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactSidebar;
