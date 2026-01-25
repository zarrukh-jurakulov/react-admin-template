import {Spin} from "antd";
import {LoadingOutlined} from "@ant-design/icons";

const SuspenseLoading = () => {
    return (
        <div className="h-[80vh] flex items-center justify-center p-8">
           <Spin indicator={<LoadingOutlined spin />} size="large" tip={"Page loading..."} />
        </div>
    );
};

export default SuspenseLoading;