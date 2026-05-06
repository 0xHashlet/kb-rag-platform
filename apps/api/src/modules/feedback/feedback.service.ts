import { Injectable } from "@nestjs/common";
import { CreateFeedbackDto } from "./dto/create-feedback.dto";
import { FeedbackSummary } from "./types/feedback-summary.type";

@Injectable()
export class FeedbackService {
  list(): FeedbackSummary[] {
    // 反馈要和具体回答关联，后续用于发现无引用回答、错引和知识缺口。
    return [{ id: "fb_1", type: "dislike", messageTitle: "年假规则咨询", content: "引用不够准确" }];
  }

  create(dto: CreateFeedbackDto) {
    return { id: "fb_new", ...dto };
  }
}
