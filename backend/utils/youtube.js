import ytdl from '@distube/ytdl-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getYouTubeInfo = async (url) => {
  try {
    const info = await ytdl.getInfo(url);
    
    // Get all video formats with both audio and video
    const videoFormats = info.formats
      .filter(f => f.hasVideo && f.hasAudio && f.container === 'mp4')
      .map(f => ({
        quality: f.qualityLabel || f.quality,
        format: f.container,
        itag: f.itag,
        hasAudio: f.hasAudio,
        hasVideo: f.hasVideo,
        qualityNumber: parseInt(f.qualityLabel) || 0
      }));

    // Remove duplicates based on quality and sort
    const uniqueFormats = [];
    const seenQualities = new Set();

    videoFormats
      .sort((a, b) => b.qualityNumber - a.qualityNumber)
      .forEach(format => {
        if (!seenQualities.has(format.quality)) {
          seenQualities.add(format.quality);
          uniqueFormats.push(format);
        }
      });

    return {
      platform: 'youtube',
      title: info.videoDetails.title,
      thumbnail: info.videoDetails.thumbnails[info.videoDetails.thumbnails.length - 1].url,
      duration: info.videoDetails.lengthSeconds,
      channel: info.videoDetails.author.name,
      views: info.videoDetails.viewCount,
      formats: uniqueFormats.length > 0 ? uniqueFormats : [
        { quality: '360p', format: 'mp4', itag: '18' }
      ],
      url: url,
      videoId: info.videoDetails.videoId
    };
  } catch (error) {
    throw new Error('Failed to fetch YouTube video info: ' + error.message);
  }
};

export const downloadYouTubeVideo = async (url, quality) => {
  try {
    const info = await ytdl.getInfo(url);
    
    // Find the best format matching the quality
    let selectedFormat;
    
    if (quality) {
      selectedFormat = info.formats.find(f => f.itag == quality);
    }
    
    // Fallback to best quality with audio and video
    if (!selectedFormat) {
      selectedFormat = info.formats.find(
        f => f.hasVideo && f.hasAudio && f.container === 'mp4'
      );
    }
    
    // Last resort fallback
    if (!selectedFormat) {
      selectedFormat = ytdl.chooseFormat(info.formats, { quality: 'highest' });
    }

    if (!selectedFormat || !selectedFormat.url) {
      throw new Error('No suitable format found');
    }

    // Return video stream URL with cookie support
    const downloadUrl = selectedFormat.url;
    
    return {
      success: true,
      downloadUrl: downloadUrl,
      filename: `${info.videoDetails.title.replace(/[^a-z0-9]/gi, '_')}.mp4`,
      title: info.videoDetails.title,
      directDownload: true
    };
  } catch (error) {
    throw new Error('Failed to get download link: ' + error.message);
  }
};

export const getYouTubeDownloadStream = async (url, quality) => {
  try {
    const options = quality 
      ? { quality: quality }
      : { quality: 'highest', filter: 'audioandvideo' };
    
    return ytdl(url, options);
  } catch (error) {
    throw new Error('Failed to create download stream: ' + error.message);
  }
};