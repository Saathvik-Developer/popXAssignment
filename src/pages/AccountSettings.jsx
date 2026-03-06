import React, { useState } from 'react';
import MobileContainer from '../components/MobileContainer';
import ProfileCard from '../components/ProfileCard';
import { useLocation } from 'react-router-dom';

export default function AccountSettings() {
    const location = useLocation();
    const { name = 'Marry Doe', email = 'Marry@gmail.com' } = location.state || {};
    const [avatar, setAvatar] = useState("https://images.unsplash.com/photo-1506794778202-cad84cf45f1a?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80");

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatar(URL.createObjectURL(file));
        }
    };

    return (
        <MobileContainer className="bg-[#f7f8f9]">
            <div className="bg-white px-4 py-[18px] shadow-sm z-10 w-full mb-0 rounded-t-[30px] rounded-b-none">
                <h1 className="text-[17px] font-semibold text-gray-900 tracking-tight">Account Settings</h1>
            </div>
            <div className="flex-1 p-[20px] pt-[30px] bg-[#f7f8f9]">
                <ProfileCard
                    avatarUrl={avatar}
                    onAvatarChange={handleAvatarChange}
                    name={name}
                    email={email}
                    description="Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam"
                />
                <div className="mt-10 border-t border-gray-300 border-dashed" />
            </div>
        </MobileContainer>
    );
}
