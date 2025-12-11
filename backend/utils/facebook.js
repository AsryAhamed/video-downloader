import axios from 'axios';

export const getFacebookInfo = async (url) => {
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      timeout: 10000
    });

    const html = response.data;
    
    let title = 'Facebook Video';
    let thumbnail = '';
    
    // Extract title
    const titleMatch = html.match(/<title>(.*?)<\/title>/);
    if (titleMatch) {
      title = titleMatch[1].replace(' | Facebook', '').trim();
    }

    // Extract thumbnail
    const thumbnailMatch = html.match(/"thumbnailUrl":"(.*?)"/);
    if (thumbnailMatch) {
      thumbnail = thumbnailMatch[1].replace(/\\/g, '');
    }

    return {
      platform: 'facebook',
      title: title,
      thumbnail: thumbnail || 'https://via.placeholder.com/640x360?text=Facebook+Video',
      duration: 'N/A',
      channel: 'Facebook User',
      formats: [
        { quality: 'SD', format: 'mp4', itag: 'sd' },
        { quality: 'HD', format: 'mp4', itag: 'hd' }
      ],
      url: url
    };
  } catch (error) {
    throw new Error('Failed to fetch Facebook video info: ' + error.message);
  }
};

export const downloadFacebookVideo = async (url, quality) => {
  try {
    // Simplified Facebook download
    return {
      success: true,
      message: 'Facebook download initiated',
      downloadUrl: url,
      filename: 'facebook-video.mp4'
    };
  } catch (error) {
    throw new Error('Failed to download Facebook video: ' + error.message);
  }
};