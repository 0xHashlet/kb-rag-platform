import {
  AppstoreOutlined,
  AuditOutlined,
  BookOutlined,
  CloudUploadOutlined,
  CommentOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  FileSearchOutlined,
  HistoryOutlined,
  LockOutlined,
  LoginOutlined,
  MessageOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
  WalletOutlined
} from "@ant-design/icons";
import { Layout, Menu, Typography } from "antd";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AdminTablePage } from "./pages/AdminTablePage";
import { ChatPage } from "./pages/ChatPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DocumentUploadPage } from "./pages/DocumentUploadPage";
import { HistoryPage } from "./pages/HistoryPage";
import { LoginPage } from "./pages/LoginPage";
import { ReferencePreviewPage } from "./pages/ReferencePreviewPage";
import { adminPages } from "./pages/adminPageConfig";

const { Header, Sider, Content } = Layout;

const menuItems = [
  { key: "/login", icon: <LoginOutlined />, label: <Link to="/login">登录</Link> },
  { key: "/chat", icon: <MessageOutlined />, label: <Link to="/chat">问答</Link> },
  { key: "/history", icon: <HistoryOutlined />, label: <Link to="/history">历史会话</Link> },
  { key: "/references", icon: <FileSearchOutlined />, label: <Link to="/references">引用预览</Link> },
  {
    key: "admin",
    icon: <DashboardOutlined />,
    label: "管理后台",
    children: [
      { key: "/admin/dashboard", icon: <DashboardOutlined />, label: <Link to="/admin/dashboard">Dashboard</Link> },
      { key: "/admin/users", icon: <UserOutlined />, label: <Link to="/admin/users">用户管理</Link> },
      { key: "/admin/roles", icon: <TeamOutlined />, label: <Link to="/admin/roles">角色管理</Link> },
      { key: "/admin/departments", icon: <DeploymentUnitOutlined />, label: <Link to="/admin/departments">部门管理</Link> },
      { key: "/admin/knowledge-bases", icon: <BookOutlined />, label: <Link to="/admin/knowledge-bases">知识库管理</Link> },
      { key: "/admin/documents", icon: <DatabaseOutlined />, label: <Link to="/admin/documents">文档管理</Link> },
      { key: "/admin/upload", icon: <CloudUploadOutlined />, label: <Link to="/admin/upload">文档上传</Link> },
      { key: "/admin/ingestion-jobs", icon: <AppstoreOutlined />, label: <Link to="/admin/ingestion-jobs">索引任务</Link> },
      { key: "/admin/permissions", icon: <LockOutlined />, label: <Link to="/admin/permissions">权限配置</Link> },
      { key: "/admin/chat-logs", icon: <CommentOutlined />, label: <Link to="/admin/chat-logs">问答日志</Link> },
      { key: "/admin/feedback", icon: <AuditOutlined />, label: <Link to="/admin/feedback">反馈管理</Link> },
      { key: "/admin/evaluation", icon: <FileSearchOutlined />, label: <Link to="/admin/evaluation">评测管理</Link> },
      { key: "/admin/model-config", icon: <SettingOutlined />, label: <Link to="/admin/model-config">模型配置</Link> },
      { key: "/admin/usage", icon: <WalletOutlined />, label: <Link to="/admin/usage">成本统计</Link> }
    ]
  }
];

export default function App() {
  const location = useLocation();

  return (
    <Layout className="app-shell">
      <Sider width={260} className="app-sider">
        <div className="brand">
          <Typography.Title level={4}>企业知识库问答</Typography.Title>
          <Typography.Text type="secondary">RAG · 权限 · 评测 · 成本</Typography.Text>
        </div>
        <Menu mode="inline" selectedKeys={[location.pathname]} defaultOpenKeys={["admin"]} items={menuItems} />
      </Sider>
      <Layout>
        <Header className="app-header">
          <Typography.Text strong>生产级知识库问答系统控制台</Typography.Text>
        </Header>
        <Content className="app-content">
          <Routes>
            <Route path="/" element={<Navigate to="/chat" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/references" element={<ReferencePreviewPage />} />
            <Route path="/admin/dashboard" element={<DashboardPage />} />
            <Route path="/admin/upload" element={<DocumentUploadPage />} />
            {adminPages.map((page) => (
              <Route key={page.path} path={page.path} element={<AdminTablePage config={page} />} />
            ))}
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
}
