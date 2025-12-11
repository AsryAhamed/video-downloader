import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const contactsDir = path.join(__dirname, '../contacts');

// Ensure contacts directory exists
if (!fs.existsSync(contactsDir)) {
  fs.mkdirSync(contactsDir, { recursive: true });
}

export const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const contactData = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      timestamp: new Date().toISOString()
    };

    const contactsFile = path.join(contactsDir, 'contacts.json');
    let contacts = [];

    if (fs.existsSync(contactsFile)) {
      const fileContent = fs.readFileSync(contactsFile, 'utf8');
      contacts = JSON.parse(fileContent);
    }

    contacts.push(contactData);
    fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));

    res.json({ 
      success: true, 
      message: 'Thank you! Your message has been sent successfully.' 
    });
  } catch (error) {
    console.error('Error saving contact:', error);
    res.status(500).json({ error: 'Failed to save contact message' });
  }
};

export const getAllContacts = async (req, res) => {
  try {
    const contactsFile = path.join(contactsDir, 'contacts.json');

    if (!fs.existsSync(contactsFile)) {
      return res.json({ contacts: [] });
    }

    const fileContent = fs.readFileSync(contactsFile, 'utf8');
    const contacts = JSON.parse(fileContent);

    res.json({ contacts });
  } catch (error) {
    console.error('Error reading contacts:', error);
    res.status(500).json({ error: 'Failed to read contacts' });
  }
};