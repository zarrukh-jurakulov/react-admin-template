import React, {useState} from 'react';
import {Layout} from 'antd';
import {Outlet} from "react-router";
import Sidebar from "./sidebar.tsx";
import Navbar from "./navbar.tsx";

const {Content} = Layout;

const RootLayout: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <Layout style={{minHeight: '100vh'}}>
            <Sidebar collapsed={collapsed}/>
            <Layout>
                <Navbar collapsed={collapsed} setCollapsed={setCollapsed}/>
                <Content
                    style={{
                        margin: '24px 16px',
                        padding: 24,
                        minHeight: 280,
                    }}
                >
                    <Outlet/>
                </Content>
            </Layout>
        </Layout>
    );
};

export default RootLayout;