import { Module } from "@nestjs/common";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { RolesModule } from "./modules/roles/roles.module";
import { DepartmentsModule } from "./modules/departments/departments.module";
import { PermissionsModule } from "./modules/permissions/permissions.module";
import { KnowledgeBasesModule } from "./modules/knowledge-bases/knowledge-bases.module";
import { DocumentsModule } from "./modules/documents/documents.module";
import { IngestionModule } from "./modules/ingestion/ingestion.module";
import { RetrievalModule } from "./modules/retrieval/retrieval.module";
import { ChatModule } from "./modules/chat/chat.module";
import { LlmGatewayModule } from "./modules/llm-gateway/llm-gateway.module";
import { FeedbackModule } from "./modules/feedback/feedback.module";
import { EvaluationModule } from "./modules/evaluation/evaluation.module";
import { UsageLogsModule } from "./modules/usage-logs/usage-logs.module";

@Module({
  imports: [
    AuthModule,
    UsersModule,
    RolesModule,
    DepartmentsModule,
    PermissionsModule,
    KnowledgeBasesModule,
    DocumentsModule,
    IngestionModule,
    RetrievalModule,
    ChatModule,
    LlmGatewayModule,
    FeedbackModule,
    EvaluationModule,
    UsageLogsModule
  ]
})
export class AppModule {}
