import {Layout, Menu} from "antd";
import {HomeOutlined} from "@ant-design/icons";
import {Link} from "react-router";

const {Sider} = Layout;

type Props = {
    collapsed?: boolean;
}

function Sidebar({collapsed}: Props) {
    return (
        <Sider theme={"light"} trigger={null} collapsible collapsed={collapsed}>
            <div className={"text-3xl h-20 text-center pt-4"}>
                Logo
            </div>
            <Menu
                theme="light"
                mode="inline"
                defaultSelectedKeys={['1']}
                items={[
                    {
                        key: '1',
                        icon: <HomeOutlined />,
                        label: <Link to={"/"}>Home</Link>,
                    },
                ]}
            />
        </Sider>
    );
}

export default Sidebar;