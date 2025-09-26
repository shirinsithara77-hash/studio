import { ImagePlaceholder, PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder => {
    return PlaceHolderImages.find(img => img.id === id) || {
        id: 'fallback',
        description: 'Fallback Image',
        imageUrl: 'https://picsum.photos/seed/fallback/200/200',
        imageHint: 'placeholder image'
    };
};

export type User = {
  id: string;
  name: string;
  avatar: ImagePlaceholder;
};

export type Story = {
  id: string;
  user: User;
  image: ImagePlaceholder;
  viewed: boolean;
};

export type Snap = {
  id: string;
  user: User;
  image: ImagePlaceholder;
  title: string;
  timestamp: string;
};

export type Message = {
    id: string;
    sender: User;
    text: string;
    timestamp: string;
}

export type Conversation = {
    id: string;
    participants: User[];
    messages: Message[];
    lastMessage: Message;
}

export const users: User[] = [
    { id: 'user-1', name: 'You', avatar: getImage('user-1') },
    { id: 'user-2', name: 'Alex Doe', avatar: getImage('user-2') },
    { id: 'user-3', name: 'Sam Smith', avatar: getImage('user-3') },
    { id: 'user-4', name: 'Jamie Ray', avatar: getImage('user-4') },
    { id: 'user-5', name: 'Chris P.', avatar: getImage('user-5') },
    { id: 'user-6', name: 'Pat Jones', avatar: getImage('user-6') },
];

export const stories: Story[] = [
    { id: 'story-1', user: users[1], image: getImage('story-1'), viewed: false },
    { id: 'story-2', user: users[2], image: getImage('story-2'), viewed: false },
    { id: 'story-3', user: users[3], image: getImage('story-3'), viewed: true },
    { id: 'story-4', user: users[4], image: getImage('story-4'), viewed: false },
    { id: 'story-5', user: users[5], image: getImage('story-5'), viewed: true },
    { id: 'story-6', user: users[1], image: getImage('story-2'), viewed: false },
    { id: 'story-7', user: users[3], image: getImage('story-4'), viewed: false },
];

export const snaps: Snap[] = [
    { id: 'snap-1', user: users[2], image: getImage('snap-1'), title: 'Vibrant Street Art', timestamp: '2h ago' },
    { id: 'snap-2', user: users[3], image: getImage('snap-2'), title: 'Morning Coffee', timestamp: '3h ago' },
    { id: 'snap-3', user: users[4], image: getImage('snap-3'), title: 'Park Day with Buddy', timestamp: '5h ago' },
    { id: 'snap-4', user: users[5], image: getImage('snap-4'), title: 'City Nights', timestamp: '8h ago' },
    { id: 'snap-5', user: users[1], image: getImage('snap-5'), title: 'Flower Market Finds', timestamp: '1d ago' },
    { id: 'snap-6', user: users[3], image: getImage('snap-6'), title: 'Rooftop Sunsets', timestamp: '2d ago' },
    { id: 'snap-7', user: users[4], image: getImage('snap-7'), title: 'A quiet read', timestamp: '2d ago' },
    { id: 'snap-8', user: users[2], image: getImage('snap-8'), title: 'Spinning some classics', timestamp: '3d ago' },
];

const conversationMessages: Message[][] = [
    [
        { id: 'msg-1-1', sender: users[1], text: 'Hey! How was the concert?', timestamp: '10:00 AM' },
        { id: 'msg-1-2', sender: users[0], text: 'It was amazing! So loud and full of energy.', timestamp: '10:01 AM' },
        { id: 'msg-1-3', sender: users[1], text: 'Awesome! Saw your story, looked epic.', timestamp: '10:01 AM' },
    ],
    [
        { id: 'msg-2-1', sender: users[2], text: 'Did you see that new filter?', timestamp: 'Yesterday' },
        { id: 'msg-2-2', sender: users[0], text: 'The sparkly one? Yes, I love it!', timestamp: 'Yesterday' },
    ],
    [
        { id: 'msg-3-1', sender: users[0], text: 'Planning to go to the beach this weekend.', timestamp: 'Tuesday' },
        { id: 'msg-3-2', sender: users[3], text: 'Sounds fun! Count me in.', timestamp: 'Wednesday' },
    ],
];

export const conversations: Conversation[] = [
    {
        id: 'convo-1',
        participants: [users[0], users[1]],
        messages: conversationMessages[0],
        lastMessage: conversationMessages[0][conversationMessages[0].length-1],
    },
    {
        id: 'convo-2',
        participants: [users[0], users[2]],
        messages: conversationMessages[1],
        lastMessage: conversationMessages[1][conversationMessages[1].length-1],
    },
    {
        id: 'convo-3',
        participants: [users[0], users[3]],
        messages: conversationMessages[2],
        lastMessage: conversationMessages[2][conversationMessages[2].length-1],
    },
];
