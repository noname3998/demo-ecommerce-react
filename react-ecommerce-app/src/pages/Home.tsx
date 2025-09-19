import React from 'react';

const Home: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-md">
                <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
                    <a href="/" className="text-2xl font-bold text-blue-600">
                        Shop
                    </a>
                    <div className="flex space-x-4">
                        <a
                            href="/Login"
                            className="px-4 py-2 rounded hover:bg-blue-100 text-blue-600 font-medium"
                        >
                            Đăng Nhập
                        </a>
                        <a
                            href="/Register"
                            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 font-medium"
                        >
                            Đăng Ký
                        </a>
                    </div>
                </div>
            </nav>

            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)]">
                <h1 className="text-4xl font-bold mb-4">Shop</h1>
                <p className="text-lg mb-8">Slogan</p>
                <a
                    href="/Products"
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Mua Ngay
                </a>
            </div>
        </div>
    );
};

export default Home;
