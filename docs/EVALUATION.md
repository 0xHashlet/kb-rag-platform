# 评测体系

## 评测对象

评测系统覆盖检索质量、引用准确率、回答相关性和人工评分，避免系统只看“回答像不像”。

## 标准问题集

`EvalDataset` 维护评测集，`EvalQuestion` 维护：

- 标准问题
- 期望答案
- 期望引用文档
- 期望 chunk
- 适用知识库
- 标签和难度

## 指标

- `Recall@K`：期望 chunk 是否出现在 TopK 检索结果中。
- `Precision@K`：TopK 中相关 chunk 占比。
- `Citation Accuracy`：回答引用是否命中期望文档或 chunk。
- `Answer Relevance`：答案与期望答案的相关性，可先人工评分，后续接 evaluator model。
- 人工评分：支持正确性、完整性、可读性、引用可信度。

## 评测报告

`EvalRun` 记录运行配置、模型配置、知识库版本和时间范围。`EvalResult` 记录单题结果、召回列表、引用、回答、耗时、token 和成本。

第一阶段只建立模型和文档；MVP 后开始接入 mock 评测运行。
