import {Button, Layout, theme} from "antd";
import {MenuFoldOutlined, MenuUnfoldOutlined} from "@ant-design/icons";

const {Header} = Layout;

type Props = {
    collapsed?: boolean;
    setCollapsed: (collapsed: boolean) => void;
}

function Navbar({collapsed, setCollapsed}: Props) {
    const {
        token: {colorBgContainer},
    } = theme.useToken();

    return (
        <Header style={{padding: 0, background: colorBgContainer}}>
            <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined/> : <MenuFoldOutlined/>}
                onClick={() => setCollapsed(!collapsed)}
                style={{
                    fontSize: '16px',
                    width: 64,
                    height: 64,
                }}
            />
        </Header>
    )
}

export default Navbar;