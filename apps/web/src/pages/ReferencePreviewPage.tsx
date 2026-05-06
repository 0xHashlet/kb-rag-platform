import { Card, Descriptions, Typography } from "antd";

export function ReferencePreviewPage() {
  return (
    <div className="page-stack">
      <Typography.Title level={3}>引用文档预览</Typography.Title>
      <Card title="员工手册.pdf">
        <Descriptions bordered column={1}>
          <Descriptions.Item label="documentId">doc_policy</Descriptions.Item>
          <Descriptions.Item label="chunkId">chunk_102</Descriptions.Item>
          <Descriptions.Item label="章节">第 3 章 年假制度</Descriptions.Item>
          <Descriptions.Item label="页码">12</Descriptions.Item>
          <Descriptions.Item label="引用片段">员工连续工作满一年后可享受带薪年假，具体天数按工龄分档。</Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
}
