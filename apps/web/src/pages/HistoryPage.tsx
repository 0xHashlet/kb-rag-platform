import { Card, Table, Typography } from "antd";

export function HistoryPage() {
  return (
    <div className="page-stack">
      <Typography.Title level={3}>会话历史</Typography.Title>
      <Card>
        <Table
          pagination={false}
          dataSource={[{ key: "1", title: "员工制度咨询", knowledgeBase: "制度知识库", messages: 6, updatedAt: "2026-05-06 10:30" }]}
          columns={[
            { title: "会话", dataIndex: "title" },
            { title: "知识库", dataIndex: "knowledgeBase" },
            { title: "消息数", dataIndex: "messages" },
            { title: "更新时间", dataIndex: "updatedAt" }
          ]}
        />
      </Card>
    </div>
  );
}
