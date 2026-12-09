# Qwen-Image-2.1 LoRA NPU 확인 (2026-12-09)

- 패키지: `2026.4.0-qwenimage21-tok1024-lora-fxbx3`, SHA256 `2d18bb87acb91ec69a40d775ac708d9dfce2caab54435019971ca655eb3c6d7a`
- 환경: Furiosa RNGD 1장, SDK 2026.4.0, fxbX 0.10.15
- LoRA: SEEDRAAI/Qwen-Image-2.1-LoRA-Polaroid@6bc95542, `p0laroid_qwen_v1.safetensors`, 강도 0.7, 512×512, 40스텝, seed 20261122

| 확인 | 결과 |
| --- | --- |
| 대상 가중치 | 224쌍 모두 이름·모양 일치, 부분 적용 없음 |
| 기본 → LoRA → LoRA → 기본 | LoRA 두 번은 같고 기본과 다름, 마지막 기본은 처음 기본과 파일 SHA256 일치 |
| 256·1024 토큰 프로필 | LoRA 적용 실행 통과 |
| 요청 시간(짧은 프롬프트) | 기본 첫 요청 70초, LoRA 첫 요청 83초, 같은 LoRA 반복 51초 |

원본 CPU 파이프라인과의 수치 비교와 스타일 품질 평가는 하지 않았습니다.
