import { useState } from 'react';
import { uploadAPI } from '../services/api';

export interface UploadState {
    isUploading: boolean;
    progress: number;
    error: string | null;
    uploadedFile: any | null;
}

export interface UseMediaUploadReturn {
    uploadState: UploadState;
    uploadImage: (file: File, collegeId: string, category?: string) => Promise<any>;
    uploadVideo: (file: File, collegeId: string, category?: string) => Promise<any>;
    resetUpload: () => void;
    validateFile: (file: File, type: 'image' | 'video') => { valid: boolean; error?: string };
}

export const useMediaUpload = (): UseMediaUploadReturn => {
    const [uploadState, setUploadState] = useState<UploadState>({
        isUploading: false,
        progress: 0,
        error: null,
        uploadedFile: null
    });

    // File validation
    const validateFile = (file: File, type: 'image' | 'video'): { valid: boolean; error?: string } => {
        // Check file size
        const maxImageSize = 5 * 1024 * 1024; // 5MB
        const maxVideoSize = 50 * 1024 * 1024; // 50MB

        if (type === 'image') {
            if (file.size > maxImageSize) {
                return {
                    valid: false,
                    error: 'Image file size exceeds 5MB limit'
                };
            }

            // Check image type
            const validImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            if (!validImageTypes.includes(file.type)) {
                return {
                    valid: false,
                    error: 'Invalid image format. Allowed: JPEG, PNG, WebP'
                };
            }
        } else if (type === 'video') {
            if (file.size > maxVideoSize) {
                return {
                    valid: false,
                    error: 'Video file size exceeds 50MB limit'
                };
            }

            // Check video type
            const validVideoTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
            if (!validVideoTypes.includes(file.type)) {
                return {
                    valid: false,
                    error: 'Invalid video format. Allowed: MP4, WebM, MOV'
                };
            }
        }

        return { valid: true };
    };

    // Upload image
    const uploadImage = async (file: File, collegeId: string, category: string = 'gallery') => {
        try {
            // Validate file
            const validation = validateFile(file, 'image');
            if (!validation.valid) {
                setUploadState({
                    isUploading: false,
                    progress: 0,
                    error: validation.error || 'Invalid file',
                    uploadedFile: null
                });
                throw new Error(validation.error);
            }

            // Reset state and start upload
            setUploadState({
                isUploading: true,
                progress: 0,
                error: null,
                uploadedFile: null
            });

            // Upload with progress tracking
            const response = await uploadAPI.uploadImage(
                file,
                collegeId,
                category,
                (progress: number) => {
                    setUploadState(prev => ({
                        ...prev,
                        progress
                    }));
                }
            );

            // Success
            setUploadState({
                isUploading: false,
                progress: 100,
                error: null,
                uploadedFile: response.data.data
            });

            return response.data.data;
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || 'Failed to upload image';
            setUploadState({
                isUploading: false,
                progress: 0,
                error: errorMessage,
                uploadedFile: null
            });
            throw error;
        }
    };

    // Upload video
    const uploadVideo = async (file: File, collegeId: string, category: string = 'gallery') => {
        try {
            // Validate file
            const validation = validateFile(file, 'video');
            if (!validation.valid) {
                setUploadState({
                    isUploading: false,
                    progress: 0,
                    error: validation.error || 'Invalid file',
                    uploadedFile: null
                });
                throw new Error(validation.error);
            }

            // Reset state and start upload
            setUploadState({
                isUploading: true,
                progress: 0,
                error: null,
                uploadedFile: null
            });

            // Upload with progress tracking
            const response = await uploadAPI.uploadVideo(
                file,
                collegeId,
                category,
                (progress: number) => {
                    setUploadState(prev => ({
                        ...prev,
                        progress
                    }));
                }
            );

            // Success
            setUploadState({
                isUploading: false,
                progress: 100,
                error: null,
                uploadedFile: response.data.data
            });

            return response.data.data;
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || 'Failed to upload video';
            setUploadState({
                isUploading: false,
                progress: 0,
                error: errorMessage,
                uploadedFile: null
            });
            throw error;
        }
    };

    // Reset upload state
    const resetUpload = () => {
        setUploadState({
            isUploading: false,
            progress: 0,
            error: null,
            uploadedFile: null
        });
    };

    return {
        uploadState,
        uploadImage,
        uploadVideo,
        resetUpload,
        validateFile
    };
};
