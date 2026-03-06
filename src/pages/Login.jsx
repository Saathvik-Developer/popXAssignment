import React, { useState } from 'react';
import MobileContainer from '../components/MobileContainer';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <MobileContainer>
            <div className="flex-1 flex flex-col p-6 pt-10">
                <h1 className="text-[28px] font-semibold text-gray-900 mb-3 leading-tight tracking-tight w-11/12">
                    Signin to your PopX account
                </h1>
                <p className="text-[15px] text-gray-500 overflow-hidden text-ellipsis w-[90%] leading-relaxed mb-8">
                    Lorem ipsum dolor sit amet,<br />
                    consectetur adipiscing elit.
                </p>

                <form className="flex flex-col gap-[18px]" onSubmit={(e) => { e.preventDefault(); navigate('/account', { state: { name: 'User', email } }); }}>
                    <div className="flex flex-col gap-6">
                        <InputField
                            label="Email Address"
                            type="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <InputField
                            label="Password"
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <Button type="submit" variant={email && password ? 'primary' : 'disabled'} disabled={!email || !password} className="mt-2">
                        Login
                    </Button>
                </form>
            </div>
        </MobileContainer>
    );
}
