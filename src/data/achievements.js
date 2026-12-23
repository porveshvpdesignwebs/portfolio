/**
 * ============================================================================
 * EDIT YOUR ACHIEVEMENTS HERE — Single Source of Truth
 * ============================================================================
 * Fields:
 *   id:          Unique string or number
 *   title:       Short milestone headline
 *   description: 1–2 sentences describing the highlight
 *   date:        Display date (e.g., "Active • 2026")
 *   category:    One of: "Gaming", "Community", "Tech", "Academics"
 *                (Filter buttons update automatically!)
 *   badge:       Short top-left status label (e.g., "Active", "Student", "Locked")
 *   iconType:    Visual emblem shown on the card:
 *                "minecraft" | "cube" | "discord" | "tech" | "academics" | "gamepad" | "growth"
 *   image:       Optional URL or local path in /public (overrides iconType visual)
 *   tagStatus:   Optional object to show the interactive Minecraft Tag Status
 *                panel inside the click-to-open modal (hidden until clicked).
 */

export const achievements = [
  {
    id: 'minecraft-tags-status',
    title: 'Minecraft Tags Status',
    description:
      'Click this card to view the locked tag status, live drop window countdown, and profile name history.',
    date: 'Updated • Dec 2026',
    category: 'Gaming',
    badge: 'Locked',
    iconType: 'minecraft',
    image: null,
    tagStatus: {
      trackedName: 'RABURIPA',
      status: 'Locked',
      searches: '1 / month',
      profilesCount: '1 result',
      currentProfile: 'SHOSA_TEKURIPA',
      dropWindows: [
        {
          label: '1/18/2027 • 5:01:21 PM',
          iso: '2027-01-18T17:01:21+05:30',
        },
        {
          label: '1/22/2027 • 7:31:29 PM',
          iso: '2027-01-22T19:31:29+05:30',
        },
      ],
      history: [
        {
          order: 5,
          name: 'SHOSA_TEKURIPA',
          changedAt: '12/14/2026 • 6:16:25 PM',
          margin: '± 2.0d',
          duration: '~8.7d',
          highlighted: false,
        },
        {
          order: 4,
          name: 'RABURIPA',
          changedAt: '11/9/2026 • 8:38:07 AM',
          margin: '± 3.5d',
          duration: '~35d',
          highlighted: true,
        },
        {
          order: 3,
          name: 'DESYRIPA',
          changedAt: '10/6/2026 • 9:04:28 PM',
          margin: '± 28m',
          duration: '~33d',
          highlighted: false,
        },
        {
          order: 2,
          name: '386k_',
          changedAt: '4/2/2026 • 12:55:34 PM',
          margin: '± 4.3d',
          duration: '~187d',
          highlighted: false,
        },
        {
          order: 1,
          name: 'sexyninj',
          changedAt: null,
          margin: null,
          duration: null,
          highlighted: false,
        },
      ],
    },
  },
  {
    id: 'discord-community',
    title: 'Active Discord Community Contributor',
    description:
      'Connecting with fellow gamers on Discord (@techripa), collaborating across conversations, and helping build welcoming communities.',
    date: 'Active • 2026',
    category: 'Community',
    badge: 'Active',
    iconType: 'discord',
    image: null,
    friendRequest: {
      adminEmail: 'porveshvp@gmail.com',
      adminDiscord: 'techripa',
    },
  },
  {
    id: 'tech-exploration',
    title: 'Web & Tech Exploration',
    description:
      'Exploring computers, modern digital platforms, and creative web tools while continuously building practical technical skills.',
    date: 'Ongoing • 2026',
    category: 'Tech',
    badge: 'Creator',
    iconType: 'tech',
    image: null,
    externalLink: {
      label: 'Open Portfolio Drive',
      url: 'https://drive.google.com/drive/folders/1NZiqfUnqJ2_WEKPx-CyxknEZS6JE-V9v?usp=drive_link',
      description: 'View my portfolio files, projects, and creative resources on Google Drive.',
    },
  },
  {
    id: 'school-journey',
    title: 'Holy Innocent School Journey',
    description:
      'Currently pursuing 10th standard at Holy Innocent School while nurturing curiosity in technology, creativity, and communication.',
    date: '2026',
    category: 'Academics',
    badge: 'Student',
    iconType: 'academics',
    image: null,
  },
  {
    id: 'gaming-strategy',
    title: 'Minecraft & Online Strategy',
    description:
      'Passionate about exploring, building, strategizing, and teaming up with other players across Minecraft and online games.',
    date: 'Ongoing • 2026',
    category: 'Gaming',
    badge: 'Gamer',
    iconType: 'gamepad',
    image: null,
    playRequest: {
      adminEmail: 'porveshvp@gmail.com',
    },
  },
  {
    id: 'community-growth',
    title: 'Collaboration & Digital Growth',
    description:
      'Committed to learning new skills, sharing ideas with like-minded people, and turning interests into meaningful opportunities.',
    date: 'Ongoing • 2026',
    category: 'Community',
    badge: 'Growth',
    iconType: 'growth',
    image: null,
  },
];
