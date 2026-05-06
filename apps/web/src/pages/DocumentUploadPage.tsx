import { Button, Card, Form, Input, Select, Steps, Typography, Upload } from "antd";
import { InboxOutlined } from "@ant-design/icons";

export function DocumentUploadPage() {
  return (
    <div className="page-stack">
      <Typography.Title level={3}>文档上传</Typography.Title>
      <Card>
        <Form layout="vertical">
          <Form.Item label="知识库">
            <Select value="kb_policy" options={[{ value: "kb_policy", label: "制度知识库" }]} />
          </Form.Item>
          <Form.Item label="文档标题">
            <Input placeholder="例如：员工手册.pdf" />
          </Form.Item>
          <Upload.Dragger beforeUpload={() => false}>
            <p className="ant-upload-drag-icon"><InboxOutlined /></p>
            <p className="ant-upload-text">选择或拖拽文档到此区域</p>
          </Upload.Dragger>
          <Button type="primary" className="top-gap">创建异步解析任务</Button>
        </Form>
      </Card>
      <Card title="任务状态流转">
        <Steps
          current={2}
          items={[
            { title: "uploaded" },
            { title: "parsing" },
            { title: "chunking" },
            { title: "embedding" },
            { title: "indexed" },
            { title: "published" }
          ]}
        />
      </Card>
    </div>
  );
}
