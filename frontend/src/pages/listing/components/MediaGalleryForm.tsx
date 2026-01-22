import React from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';

interface MediaGalleryFormProps {
    formData: any;
    setFormData: React.Dispatch<React.SetStateAction<any>>;
}

const MediaGalleryForm: React.FC<MediaGalleryFormProps> = ({ formData, setFormData }) => {
    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00]">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Media Gallery
                </h3>
                <p className="text-sm text-gray-600">Add images and videos to showcase the college</p>
            </div>

            {formData.mediaGallery.map((media: any, index: number) => (
                <div key={index} className="border-2 border-gray-200 rounded-lg p-5 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-semibold text-[#0B3C5D]">Media Item #{index + 1}</h4>
                        <button
                            type="button"
                            onClick={() => {
                                const updatedGallery = formData.mediaGallery.filter((_: any, i: number) => i !== index);
                                setFormData((prev: any) => ({ ...prev, mediaGallery: updatedGallery }));
                            }}
                            className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                        >
                            <FaTrash className="w-4 h-4" /> Remove
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                Media Type
                            </label>
                            <select
                                value={media.type}
                                onChange={(e) => {
                                    const updatedGallery = [...formData.mediaGallery];
                                    updatedGallery[index] = { ...media, type: e.target.value as 'image' | 'video' };
                                    setFormData((prev: any) => ({ ...prev, mediaGallery: updatedGallery }));
                                }}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                            >
                                <option value="image">📷 Image</option>
                                <option value="video">🎥 Video</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                Media URL *
                            </label>
                            <input
                                type="url"
                                value={media.src}
                                onChange={(e) => {
                                    const updatedGallery = [...formData.mediaGallery];
                                    updatedGallery[index] = { ...media, src: e.target.value };
                                    setFormData((prev: any) => ({ ...prev, mediaGallery: updatedGallery }));
                                }}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                placeholder="https://example.com/media.jpg"
                            />
                        </div>

                        <div className={media.type === 'video' ? '' : 'md:col-span-2'}>
                            <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                Alt Text/Description
                            </label>
                            <input
                                type="text"
                                value={media.alt}
                                onChange={(e) => {
                                    const updatedGallery = [...formData.mediaGallery];
                                    updatedGallery[index] = { ...media, alt: e.target.value };
                                    setFormData((prev: any) => ({ ...prev, mediaGallery: updatedGallery }));
                                }}
                                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                placeholder="Description of the media"
                            />
                        </div>

                        {media.type === 'video' && (
                            <div>
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                    Thumbnail URL (for video)
                                </label>
                                <input
                                    type="url"
                                    value={media.thumbnail || ''}
                                    onChange={(e) => {
                                        const updatedGallery = [...formData.mediaGallery];
                                        updatedGallery[index] = { ...media, thumbnail: e.target.value };
                                        setFormData((prev: any) => ({ ...prev, mediaGallery: updatedGallery }));
                                    }}
                                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                    placeholder="https://example.com/thumbnail.jpg"
                                />
                            </div>
                        )}
                    </div>
                </div>
            ))}

            <button
                type="button"
                onClick={() => {
                    setFormData((prev: any) => ({
                        ...prev,
                        mediaGallery: [...prev.mediaGallery, { type: 'image', src: '', alt: '' }]
                    }));
                }}
                className="w-full px-5 py-3 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors flex items-center justify-center gap-2 font-medium"
            >
                <FaPlus className="w-4 h-4" /> Add Media Item
            </button>
        </div>
    );
};

export default MediaGalleryForm;
