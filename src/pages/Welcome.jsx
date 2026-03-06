import React from 'react';
import MobileContainer from '../components/MobileContainer';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { MdHomeFilled } from 'react-icons/md';

export default function Welcome() {
    const navigate = useNavigate();

    return (
        <MobileContainer className="pb-20">
            <div className="flex-1 flex flex-col justify-end p-6 pb-4">
                <h1 className="text-[28px] font-semibold text-gray-900 mb-3 leading-tight tracking-tight">
                    Welcome to PopX
                </h1>
                <p className="text-[16px] text-gray-500 overflow-hidden text-ellipsis w-11/12 leading-relaxed mb-8">
                    Lorem ipsum dolor sit amet,<br />
                    consectetur adipiscing elit.
                </p>

                <div className="flex flex-col gap-3">
                    <Button variant="primary" onClick={() => navigate('/signup')}>
                        Create Account
                    </Button>
                    <Button variant="secondary" onClick={() => navigate('/login')}>
                        Already Registered? Login
                    </Button>
                </div>
            </div>

            {/* Bottom Navigation */}
            <div className="absolute bottom-4 left-0 w-full flex justify-between px-8 text-gray-400">
                <button className="p-2 hover:text-[#6C25FF] transition" onClick={() => navigate(-1)}><IoIosArrowBack size={26} /></button>
                <button className="p-2 hover:text-[#6C25FF] transition bg-[#cebdfa]/20 rounded-full text-[#6C25FF]"><MdHomeFilled size={26} /></button>
                <button className="p-2 hover:text-[#6C25FF] transition" onClick={() => navigate(1)}><IoIosArrowForward size={26} /></button>
            </div>
        </MobileContainer>
    );
}
