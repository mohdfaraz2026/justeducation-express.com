import React, { useState } from 'react';
import { FaPlus, FaTrash, FaUpload, FaLink, FaImage, FaVideo, FaSpinner } from 'react-icons/fa';
import { useMediaUpload } from '../../../hooks/useMediaUpload';

interface MediaGalleryFormProps {
    formData: any;
    setFormData: React.Dispatch<React.SetStateAction<any>>;
}

const MediaGalleryForm: React.FC<MediaGalleryFormProps> = ({ formData, setFormData }) => {
    const { uploadState, uploadImage, uploadVideo, resetUpload, validateFile } = useMediaUpload();
    const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);

    const handleFileSelect = async (index: number, file: File, type: 'image' | 'video') => {
        try {
            setUploadingIndex(index);

            // Validate file
            const validation = validateFile(file, type);
            if (!validation.valid) {
                alert(validation.error);
                setUploadingIndex(null);
                return;
            }

            // Use 'temp' as collegeId for now (will be replaced when college is created)
            const collegeId = formData.basicInfo?.name?.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase() || 'temp';

            // Upload file
            let uploadedFile;
            if (type === 'image') {
                uploadedFile = await uploadImage(file, collegeId, 'gallery');
            } else {
                uploadedFile = await uploadVideo(file, collegeId, 'gallery');
            }

            // Update form data with uploaded file info
            const updatedGallery = [...formData.mediaGallery];
            updatedGallery[index] = {
                ...updatedGallery[index],
                type: type,
                src: uploadedFile.url,
                alt: uploadedFile.originalName,
                isUploaded: true,
                filename: uploadedFile.filename,
                category: 'gallery',
                _filePreview: URL.createObjectURL(file)
            };
            setFormData((prev: any) => ({ ...prev, mediaGallery: updatedGallery }));

            resetUpload();
            setUploadingIndex(null);
        } catch (error: any) {
            console.error('Upload error:', error);
            alert(error.response?.data?.message || 'Failed to upload file');
            setUploadingIndex(null);
        }
    };

    const handleModeChange = (index: number, mode: 'upload' | 'url') => {
        const updatedGallery = [...formData.mediaGallery];
        updatedGallery[index] = {
            ...updatedGallery[index],
            _uploadMode: mode,
            src: '',
            isUploaded: false,
            filename: '',
            _filePreview: ''
        };
        setFormData((prev: any) => ({ ...prev, mediaGallery: updatedGallery }));
    };

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg border-l-4 border-[#F57C00]">
                <h3 className="text-lg font-bold text-[#0B3C5D] mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Media Gallery
                </h3>
                <p className="text-sm text-gray-600">Upload images and videos or provide URLs to showcase the college</p>
                <div className="mt-2 text-xs text-gray-500">
                    <p>• Images: Max 5MB (JPEG, PNG, WebP)</p>
                    <p>• Videos: Max 50MB (MP4, WebM, MOV)</p>
                </div>
            </div>

            {formData.mediaGallery.map((media: any, index: number) => {
                const uploadMode = media._uploadMode || 'upload';
                const isUploading = uploadingIndex === index;

                return (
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

                        {/* Upload Mode Toggle */}
                        <div className="mb-4 flex gap-2">
                            <button
                                type="button"
                                onClick={() => handleModeChange(index, 'upload')}
                                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${uploadMode === 'upload'
                                        ? 'bg-[#F57C00] text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                <FaUpload className="w-4 h-4" /> Upload File
                            </button>
                            <button
                                type="button"
                                onClick={() => handleModeChange(index, 'url')}
                                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${uploadMode === 'url'
                                        ? 'bg-[#F57C00] text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                <FaLink className="w-4 h-4" /> Use URL
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Media Type */}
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

                            {/* Upload or URL Input */}
                            {uploadMode === 'upload' ? (
                                <div>
                                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                        {media.type === 'image' ? 'Upload Image' : 'Upload Video'} *
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            accept={media.type === 'image' ? 'image/jpeg,image/jpg,image/png,image/webp' : 'video/mp4,video/webm,video/quicktime'}
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];
                                                if (file) {
                                                    handleFileSelect(index, file, media.type);
                                                }
                                            }}
                                            disabled={isUploading}
                                            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#F57C00] file:text-white hover:file:bg-[#E67300] disabled:opacity-50"
                                        />
                                        {isUploading && (
                                            <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center rounded-lg">
                                                <div className="flex items-center gap-2">
                                                    <FaSpinner className="w-5 h-5 animate-spin text-[#F57C00]" />
                                                    <span className="text-sm font-medium text-[#0B3C5D]">
                                                        Uploading... {uploadState.progress}%
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    {uploadState.error && uploadingIndex === index && (
                                        <p className="mt-1 text-xs text-red-600">{uploadState.error}</p>
                                    )}
                                </div>
                            ) : (
                                <div>
                                    <label className="block text-sm font-medium text-[#0B3C5D] mb-2">
                                        Media URL *
                                    </label>
                                    <input
                                        type="url"
                                        value={media.src}
                                        onChange={(e) => {
                                            const updatedGallery = [...formData.mediaGallery];
                                            updatedGallery[index] = { ...media, src: e.target.value, isUploaded: false };
                                            setFormData((prev: any) => ({ ...prev, mediaGallery: updatedGallery }));
                                        }}
                                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent transition-all"
                                        placeholder="https://example.com/media.jpg"
                                    />
                                </div>
                            )}

                            {/* Alt Text/Description */}
                            <div className={media.type === 'video' && uploadMode === 'url' ? '' : 'md:col-span-2'}>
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

                            {/* Thumbnail for videos (URL mode only) */}
                            {media.type === 'video' && uploadMode === 'url' && (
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

                        {/* Preview */}
                        {media.src && (
                            <div className="mt-4">
                                <label className="block text-sm font-medium text-[#0B3C5D] mb-2">Preview</label>
                                <div className="border-2 border-gray-200 rounded-lg p-3 bg-gray-50">
                                    {media.type === 'image' ? (
                                        <div className="flex items-center gap-3">
                                            <FaImage className="w-5 h-5 text-[#F57C00]" />
                                            <img
                                                src={media._filePreview || media.src}
                                                alt={media.alt || 'Preview'}
                                                className="max-h-32 rounded-lg object-cover"
                                                onError={(e) => {
                                                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150?text=Image+Not+Found';
                                                }}
                                            />
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-700">{media.alt || 'No description'}</p>
                                                {media.isUploaded && (
                                                    <p className="text-xs text-green-600 mt-1">✓ Uploaded successfully</p>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-3">
                                            <FaVideo className="w-5 h-5 text-[#F57C00]" />
                                            {uploadMode === 'upload' && media._filePreview ? (
                                                <video
                                                    src={media._filePreview}
                                                    controls
                                                    className="max-h-32 rounded-lg"
                                                />
                                            ) : (
                                                <video
                                                    src={media.src}
                                                    controls
                                                    poster={media.thumbnail}
                                                    className="max-h-32 rounded-lg"
                                                />
                                            )}
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-700">{media.alt || 'No description'}</p>
                                                {media.isUploaded && (
                                                    <p className="text-xs text-green-600 mt-1">✓ Uploaded successfully</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}

            <button
                type="button"
                onClick={() => {
                    setFormData((prev: any) => ({
                        ...prev,
                        mediaGallery: [...prev.mediaGallery, { type: 'image', src: '', alt: '', _uploadMode: 'upload' }]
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
