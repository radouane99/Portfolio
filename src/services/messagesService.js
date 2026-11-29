import { supabase } from '../lib/supabase'

const LOCAL_MESSAGES_KEY = 'portfolio_contact_messages_v1'

const SEED_WELCOME_MESSAGES = [
  {
    id: 'msg-system-ready',
    name: 'Portfolio Lead Capture System',
    email: 'radouane.elasri@usmba.ac.ma',
    topic: 'fullstack_erp',
    subject: '🏢 Custom ERP / Full-Stack Development Project',
    message:
      'Your Contact Leads Inbox is active! Every inquiry submitted via the Contact Form on radouane.elasri.cloud is automatically stored here (Supabase Cloud + Local Backup) in addition to being emailed via Web3Forms.',
    is_read: false,
    created_at: new Date().toISOString(),
  },
]

function getLocalMessages() {
  try {
    const raw = localStorage.getItem(LOCAL_MESSAGES_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch (e) {
    // ignore
  }
  return SEED_WELCOME_MESSAGES
}

function saveLocalMessages(list) {
  try {
    localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(list))
  } catch (e) {
    // ignore
  }
}

/**
 * Save a new contact inquiry submitted from Contact.jsx
 * Stores in Supabase `contact_messages` table AND local backup so zero leads are lost
 */
export async function saveContactMessage({ name, email, topic, subject, message }) {
  const newEntry = {
    id: `msg-${Date.now()}`,
    name: (name || '').trim(),
    email: (email || '').trim(),
    topic: topic || 'fullstack_erp',
    subject: subject || 'Portfolio Inquiry',
    message: (message || '').trim(),
    is_read: false,
    created_at: new Date().toISOString(),
  }

  // Always save to local storage backup immediately
  const local = getLocalMessages().filter((m) => m.id !== 'msg-system-ready')
  saveLocalMessages([newEntry, ...local])

  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .insert([
        {
          name: newEntry.name,
          email: newEntry.email,
          topic: newEntry.topic,
          subject: newEntry.subject,
          message: newEntry.message,
          is_read: false,
        },
      ])
      .select()
      .single()

    if (!error && data) {
      return { data, error: null }
    }
  } catch (e) {
    // fallback to local entry
  }

  return { data: newEntry, error: null }
}

/**
 * Fetch all contact inquiries for the Dashboard Inbox
 */
export async function getContactMessages() {
  const local = getLocalMessages()
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && Array.isArray(data) && data.length > 0) {
      return { data, error: null }
    }
  } catch (e) {
    // fallback to local
  }
  return { data: local, error: null }
}

/**
 * Toggle read/unread status of a message
 */
export async function toggleMessageRead(id, currentReadState) {
  const nextState = !currentReadState
  const local = getLocalMessages().map((m) =>
    m.id === id ? { ...m, is_read: nextState } : m
  )
  saveLocalMessages(local)

  try {
    if (!String(id).startsWith('msg-')) {
      await supabase
        .from('contact_messages')
        .update({ is_read: nextState })
        .eq('id', id)
    }
  } catch (e) {
    // ignore
  }
  return { is_read: nextState }
}

/**
 * Delete a contact message from the inbox
 */
export async function deleteContactMessage(id) {
  const local = getLocalMessages().filter((m) => m.id !== id)
  saveLocalMessages(local)

  try {
    if (!String(id).startsWith('msg-')) {
      await supabase.from('contact_messages').delete().eq('id', id)
    }
  } catch (e) {
    // ignore
  }
  return { error: null }
}
