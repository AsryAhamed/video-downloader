import { detectPlatform, validateUrl } from '../utils/platformDetector.js';
import { getYouTubeInfo, downloadYouTubeVideo } from '../utils/youtube.js';
import { getFacebookInfo, downloadFacebookVideo } from '../utils/facebook.js';
import { getInstagramInfo, downloadInstagramVideo } from '../utils/instagram.js';
import { PLATFORMS } from '../config/constants.js';
import ytdl from '@distube/ytdl-core';

export const getVideoInfo = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    if (!validateUrl(url)) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    const platform = detectPlatform(url);

    if (!platform) {
      return res.status(400).json({ 
        error: 'Unsupported platform. Only YouTube, Facebook, and Instagram are supported.' 
      });
    }

    let videoInfo;

    switch (platform) {
      case PLATFORMS.YOUTUBE:
        videoInfo = await getYouTubeInfo(url);
        break;
      case PLATFORMS.FACEBOOK:
        videoInfo = await getFacebookInfo(url);
        break;
      case PLATFORMS.INSTAGRAM:
        videoInfo = await getInstagramInfo(url);
        break;
    }

    res.json(videoInfo);
  } catch (error) {
    console.error('Error fetching video info:', error);
    res.status(500).json({ error: error.message });
  }
};

export const downloadVideo = async (req, res) => {
  try {
    const { url, quality, format } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const platform = detectPlatform(url);

    if (!platform) {
      return res.status(400).json({ error: 'Unsupported platform' });
    }

    let downloadData;

    switch (platform) {
      case PLATFORMS.YOUTUBE:
        if (format === 'mp3') {
          downloadData = {
            success: true,
            message: 'MP3 conversion feature coming soon',
            downloadUrl: null
          };
        } else {
          downloadData = await downloadYouTubeVideo(url, quality);
        }
        break;
      case PLATFORMS.FACEBOOK:
        downloadData = await downloadFacebookVideo(url, quality);
        break;
      case PLATFORMS.INSTAGRAM:
        downloadData = await downloadInstagramVideo(url, quality);
        break;
    }

    res.json(downloadData);
  } catch (error) {
    console.error('Error downloading video:', error);
    res.status(500).json({ error: error.message });
  }
};

export const streamVideo = async (req, res) => {
  try {
    const { videoId } = req.params;
    const { quality } = req.query;
    
    const url = `https://www.youtube.com/watch?v=${videoId}`;
    const info = await ytdl.getInfo(url);
    const videoTitle = info.videoDetails.title.replace(/[^a-z0-9]/gi, '_');
    
    res.setHeader('Content-Disposition', `attachment; filename="${videoTitle}.mp4"`);
    res.setHeader('Content-Type', 'video/mp4');
    
    const videoStream = ytdl(url, { 
      quality: quality || 'highest',
      filter: format => format.container === 'mp4'
    });
    
    videoStream.pipe(res);
    
    videoStream.on('error', (error) => {
      console.error('Stream error:', error);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Streaming failed' });
      }
    });
    
  } catch (error) {
    console.error('Error streaming video:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: error.message });
    }
  }
};