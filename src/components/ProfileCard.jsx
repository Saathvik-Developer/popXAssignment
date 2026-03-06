import React from 'react';
import { MdCameraAlt } from 'react-icons/md';

export default function ProfileCard({ name, email, avatarUrl, description, onAvatarChange }) {
    return (
        <div className="flex flex-col items-start w-full">
            <div className="flex items-center gap-5 mb-6">
                <div className="relative">
                    <div className="w-[76px] h-[76px] rounded-full overflow-hidden bg-gray-200">
                        {avatarUrl ? (
                            <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-gray-300" />
                        )}
                    </div>
                    <input
                        type="file"
                        accept="image/*"
                        id="avatar-upload"
                        className="hidden"
                        onChange={onAvatarChange}
                    />
                    <label
                        htmlFor="avatar-upload"
                        className="absolute bottom-0 -right-2 bg-[#6C25FF] text-white p-1.5 flex items-center justify-center rounded-full text-xs shadow-md cursor-pointer hover:bg-opacity-90 transition"
                    >
                        <MdCameraAlt size={14} />
                    </label>
                </div>
                <div>
                    <h2 className="text-[17px] font-bold text-gray-900 leading-snug">{name}</h2>
                    <p className="text-[14px] text-gray-500">{email}</p>
                </div>
            </div>
            <p className="text-[14px] text-gray-700 leading-relaxed pr-2">
                {description}
            </p>
        </div>
    );
}
