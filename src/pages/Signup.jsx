import React, { useState } from 'react';
import MobileContainer from '../components/MobileContainer';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: 'Marry Doe',
        phone: 'O123456789',
        email: 'Marry@gmail.com',
        password: 'Marry',
        company: 'Marry',
        isAgency: 'yes'
    });

    const handleChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    return (
        <MobileContainer>
            <div className="flex-1 flex flex-col p-6 pt-10 h-full">
                <h1 className="text-[28px] font-semibold text-gray-900 mb-8 leading-tight tracking-tight w-11/12">
                    Create your PopX account
                </h1>

                <form className="flex flex-col justify-between flex-1 pb-4" onSubmit={(e) => { e.preventDefault(); navigate('/account', { state: { name: formData.name, email: formData.email } }); }}>
                    <div className="flex flex-col gap-6">
                        <InputField
                            label="Full Name"
                            required
                            value={formData.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                        />
                        <InputField
                            label="Phone number"
                            required
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                        />
                        <InputField
                            label="Email address"
                            required
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                        />
                        <InputField
                            label="Password"
                            required
                            type="password"
                            value={formData.password}
                            onChange={(e) => handleChange('password', e.target.value)}
                        />
                        <InputField
                            label="Company name"
                            value={formData.company}
                            onChange={(e) => handleChange('company', e.target.value)}
                        />

                        <div className="mt-1 text-[15px]">
                            <p className="mb-3 text-gray-900 font-medium">Are you an Agency?<span className="text-red-500">*</span></p>
                            <div className="flex gap-7 items-center flex-row">
                                <label className="flex items-center gap-2 cursor-pointer text-gray-800">
                                    <input
                                        type="radio"
                                        name="agency"
                                        value="yes"
                                        checked={formData.isAgency === 'yes'}
                                        onChange={() => handleChange('isAgency', 'yes')}
                                        className="w-[22px] h-[22px] accent-[#6C25FF]"
                                    /> Yes
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer text-gray-800">
                                    <input
                                        type="radio"
                                        name="agency"
                                        value="no"
                                        checked={formData.isAgency === 'no'}
                                        onChange={() => handleChange('isAgency', 'no')}
                                        className="w-[22px] h-[22px] accent-[#6C25FF]"
                                    /> No
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto pt-8">
                        <Button type="submit" variant="primary">
                            Create Account
                        </Button>
                    </div>
                </form>
            </div>
        </MobileContainer>
    );
}
