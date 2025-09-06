// Local sample video feeds imported via Vite asset handling.
// These are ONLY for demo/reference purposes.
// If a file is missing, TypeScript will error—ensure the /video folder has these files.

// Using relative paths from this file (src/app/mocks/) up to project root /video
// Adjust if you relocate the video folder (recommended: move to /public/video for direct serving).

import v1 from '../../../video/2103099-uhd_3840_2160_30fps.mp4';
import v2 from '../../../video/854745-hd_1280_720_50fps.mp4';
import v3 from '../../../video/istockphoto-1370811252-640_adpp_is.mp4';

export interface SampleVideoMeta {
  id: string;
  label: string;
  src: string; // resolved URL after bundling
  resolution?: string;
  fps?: number;
}

export const sampleVideos: SampleVideoMeta[] = [
  { id: 'v1', label: 'Urban UHD 4K 30fps', src: v1, resolution: '3840x2160', fps: 30 },
  { id: 'v2', label: 'Traffic HD 720p 50fps', src: v2, resolution: '1280x720', fps: 50 },
  { id: 'v3', label: 'Stock 640p', src: v3, resolution: '640p' }
];
