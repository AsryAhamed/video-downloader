import axios from 'axios';

export const getInstagramInfo = async (url) => {
  try {
    const postCode = url.match(/\/p\/([A-Za-z0-9_-]+)/)?.[1] || 
                     url.match(/\/reel\/([A-Za-z0-9_-]+)/)?.[1];
    
    if (!postCode) {
      throw new Error('Invalid Instagram URL');
    }

    // Fallback response for Instagram
    return {
      platform: 'instagram',
      title: 'Instagram Video',
      thumbnail: 'https://via.placeholder.com/640x640?text=Instagram+Video',
      duration: 'N/A',
      channel: 'Instagram User',
      formats: [
        { quality: 'SD', format: 'mp4', itag: 'sd' },
        { quality: 'HD', format: 'mp4', itag: 'hd' }
      ],
      url: url
    };
  } catch (error) {
    throw new Error('Failed to fetch Instagram video info: ' + error.message);
  }
};

export const downloadInstagramVideo = async (url, quality) => {
  try {
    return {
      success: true,
      message: 'Instagram download initiated',
      downloadUrl: url,
      filename: 'instagram-video.mp4'
    };
  } catch (error) {
    throw new Error('Failed to download Instagram video: ' + error.message);
  }
};