/* Generated from FuryAwesome web-usage.json. */
window.furyWebUsageSnapshot = {
  "schema_version": 1,
  "models": {
    "Qwen/Qwen-Image-2.1": {
      "version": "2026.4.0-qwenimage21-tok1024-lora-fxbx4",
      "author_sha256": "c32600d6001911c987cfcf123d9fe4c8c5de5d19e13a8ef7c57519bca0463656",
      "recipe": {
        "version": "2026.4.0-qwenimage21-tok1024-lora-fxbx4",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run Qwen/Qwen-Image-2.1 --sample -o result.png",
        "rerun": "source fury/bin/activate\nfxbx run Qwen/Qwen-Image-2.1 --sample -o result.png",
        "activate": "source fury/bin/activate",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run Qwen/Qwen-Image-2.1 --sample -o result.png",
        "serve": "fxbx serve Qwen/Qwen-Image-2.1@2026.4.0-qwenimage21-tok1024-lora-fxbx4 --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve Qwen/Qwen-Image-2.1@2026.4.0-qwenimage21-tok1024-lora-fxbx4 --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve Qwen/Qwen-Image-2.1@2026.4.0-qwenimage21-tok1024-lora-fxbx4 --port 8000",
        "python": "from pathlib import Path\nimport base64\nimport json\nfrom urllib.request import Request, urlopen\n\npayload = {'prompt': 'A photograph of a red fox standing in fresh powder snow at sunrise in a '\n           'quiet birch forest, warm backlight, shallow depth of field, a small '\n           'wooden sign in the snow that reads \"QWEN 2.1\".',\n 'n': 1,\n 'size': '512x512',\n 'seed': 20261122,\n 'steps': 40}\n\nrequest = Request(\n    \"http://127.0.0.1:8000/v1/images/generations\", data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\noutput = Path(\"result.png\")\noutput.write_bytes(base64.b64decode(result[\"data\"][0][\"b64_json\"]))\nprint(output.resolve())",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve Qwen/Qwen-Image-2.1@2026.4.0-qwenimage21-tok1024-lora-fxbx4 --port 8000",
        "serveNote": "",
        "openai": "# 추가 설치: python -m pip install openai\nfrom pathlib import Path\nimport base64\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://127.0.0.1:8000/v1\", api_key=\"fxbx\")  # 로컬 서버는 키를 확인하지 않습니다\nresult = client.images.generate(\n    prompt='A photograph of a red fox standing in fresh powder snow at sunrise in a quiet birch forest, warm backlight, shallow depth of field, a small wooden sign in the snow that reads \"QWEN 2.1\".',\n    n=1, size='512x512',\n    extra_body={'seed': 20261122, 'steps': 40},\n)\noutput = Path(\"result.png\")\noutput.write_bytes(base64.b64decode(result.data[0].b64_json))\nprint(output.resolve())"
      },
      "introduction": {
        "title": "문장을 512×512 이미지로 만드는 연구용 실행 패키지 (프롬프트 최대 1,024토큰)",
        "about": "원하는 장면을 영어 문장으로 입력하면 PNG 이미지를 만듭니다. Qwen-Image-2.1의 원본 체크포인트를 참조하는 Fury Image Replay 2.1이며, 공개한 프로필은 512×512·40스텝·배치 1·CFG 없음입니다. 이미지 편집과 512 외 해상도는 포함하지 않습니다.",
        "use": "문장으로 장면·구도·조명을 길게 지정하는 이미지 생성 연구와 평가에 사용하세요. 시스템 메시지를 제외한 입력은 최대 1,024토큰이며, 요청마다 64·256·1024토큰 프로필 중 들어맞는 가장 작은 것을 씁니다. 1,024토큰을 넘으면 잘라내지 않고 오류로 거절하고, 1,025토큰 이상은 검증하지 않았습니다. 원본 Qwen Research License에 따라 비상업 연구·평가 전용입니다. 첫 실행에는 패키지 약 235MB 외에 원본 가중치 다운로드·캐시 공간이 필요합니다. 서빙 화면의 \"선별한 LoRA\"에서 Hugging Face LoRA를 가져와 한 요청에 하나씩 적용할 수 있습니다. 합친 가중치를 호스트 RAM에 약 13GiB 보관하고, LoRA를 켜거나 끄는 요청은 더 느립니다. LoRA는 각자의 라이선스를 따릅니다.",
        "performance": "아래 수치 중 PSNR과 1,024토큰 측정은 같은 컴파일 계획을 쓰는 이전 릴리스의 값입니다. 새 프로세스에서 패키지 예제를 실행한 첫 요청은 약 71초, 두 번째는 약 50초였고(다른 작업이 함께 도는 서버), 공식 NPU Task는 약 70만 개, SDK CPU 폴백과 재컴파일은 0건이었습니다. 이전 측정으로 1,024토큰 요청은 약 80초였습니다. 원본 CPU 파이프라인과 같은 seed·노이즈로 비교한 RGB PSNR은 짧은 프롬프트 샘플 40.66dB, 256토큰 38.2dB, 1,024토큰 19.66dB입니다. 1,024토큰은 BF16 계산 차이가 커져 CPU 텍스트 인코더만 FP32로 바꿔도 16.45dB 수준이라 그 범위 안으로 보았고 육안으로 같은 장면을 확인했습니다. 작은 수용 테스트의 결과이며 범용 품질 벤치마크는 아닙니다. HTTP 서빙(fxbx serve, fxbx 0.10.9)은 검증했습니다. 짧은 요청과 1,024토큰 요청이 각각 약 70초에 처리됐고, 1,025토큰 요청은 400으로 거절된 뒤에도 다음 요청이 정상 처리됩니다. 이번 릴리스는 fxbx 0.10.15에서 /predict와 OpenAI 호환 /v1/images/generations 서빙을 확인했고, LoRA 첫 요청은 약 83초, 같은 LoRA 반복은 약 51초였습니다.",
        "version": "2026.4.0-qwenimage21-tok1024-lora-fxbx4"
      }
    },
    "sentence-transformers/all-MiniLM-L6-v2": {
      "version": "2026.4.0-embed16-fxbx2",
      "author_sha256": "ce09b0bb89147843658cac218c1c13fdbadc875133d04221b5e240e82270c465",
      "recipe": {
        "version": "2026.4.0-embed16-fxbx2",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run sentence-transformers/all-MiniLM-L6-v2 --sample -o outputs.safetensors",
        "rerun": "source fury/bin/activate\nfxbx run sentence-transformers/all-MiniLM-L6-v2 --sample -o outputs.safetensors",
        "activate": "source fury/bin/activate",
        "serve": "curl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py sentence-transformers/all-MiniLM-L6-v2 --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py sentence-transformers/all-MiniLM-L6-v2 --port 8000",
        "serveQuick": "source fury/bin/activate\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py sentence-transformers/all-MiniLM-L6-v2 --port 8000",
        "python": "from pathlib import Path\nfrom shutil import copyfile\nimport json\nfrom urllib.request import Request, urlopen\n\nbase = \"http://127.0.0.1:8000\"\npayload = {'sample': True}\nrequest = Request(\n    base + '/predict', data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\n\n# Python도 같은 NPU 서버에서 실행합니다. 파일은 현재 폴더에 저장합니다.\nsource = Path(result[\"result_file\"])\ntarget = Path.cwd() / \"outputs.safetensors\"\nif source.resolve() != target.resolve():\n    copyfile(source, target)\nprint(target.resolve())\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nif len(text) > 2000:\n    Path(\"result.json\").write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(\"result.json\").resolve())\nelse:\n    print(text)\n",
        "serveNote": "이 원시 텐서 릴리스는 fxbX 0.9.5의 일반 serve로 열 수 없어 샘플 서버 다운로드 1줄이 추가됩니다. Python 예제는 동봉 텐서를 호출합니다. 직접 입력·전처리는 아래 상세 안내를 확인하세요.",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2\nfxbx run sentence-transformers/all-MiniLM-L6-v2 --sample -o outputs.safetensors",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py sentence-transformers/all-MiniLM-L6-v2 --port 8000"
      },
      "introduction": {
        "title": "표현이 달라도, 뜻이 비슷한 문장을 가까이.",
        "about": "문장의 의미를 숫자 벡터로 바꿔 주는 임베딩 모델입니다. 단어가 똑같지 않아도 비슷한 뜻인지 비교하는 데 쓸 수 있어요. 질문에 답을 써주는 생성 모델과는 역할이 다릅니다.",
        "use": "짧은 문장끼리 유사도 비교하기, 검색 후보 정렬하기, 비슷한 문장을 묶는 기능의 실험에 잘 어울립니다.",
        "performance": "최대 16토큰 입력의 BF16 인코더입니다. 2026-11-19, 5번 RNGD 서버에서 CPU 기준 대비 상대 L2 오차 0.0106을 확인했습니다. 장치에 올려 둔 입력 기준 병합 실행은 요청당 1.0ms, NPU 실행 횟수는 300→20회입니다. 모델은 토큰별 은닉 상태를 내며 문장 임베딩의 평균·정규화는 호스트에서 합니다. 긴 문서는 입력 범위를 먼저 확인하세요.",
        "version": "2026.4.0-embed16-fxbx2"
      }
    },
    "depth-anything/Depth-Anything-V2-Small-hf": {
      "version": "2026.4.0-depth518-bf16-fxbx2",
      "author_sha256": "0da5236d13d3a9e147d0a9cfd36c3ae953502647f1bac303591b3d4be7a17eed",
      "recipe": {
        "version": "2026.4.0-depth518-bf16-fxbx2",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run depth-anything/Depth-Anything-V2-Small-hf --sample -o outputs.safetensors",
        "rerun": "source fury/bin/activate\nfxbx run depth-anything/Depth-Anything-V2-Small-hf --sample -o outputs.safetensors",
        "activate": "source fury/bin/activate",
        "serve": "curl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py depth-anything/Depth-Anything-V2-Small-hf --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py depth-anything/Depth-Anything-V2-Small-hf --port 8000",
        "serveQuick": "source fury/bin/activate\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py depth-anything/Depth-Anything-V2-Small-hf --port 8000",
        "python": "from pathlib import Path\nfrom shutil import copyfile\nimport json\nfrom urllib.request import Request, urlopen\n\nbase = \"http://127.0.0.1:8000\"\npayload = {'sample': True}\nrequest = Request(\n    base + '/predict', data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\n\n# Python도 같은 NPU 서버에서 실행합니다. 파일은 현재 폴더에 저장합니다.\nsource = Path(result[\"result_file\"])\ntarget = Path.cwd() / \"outputs.safetensors\"\nif source.resolve() != target.resolve():\n    copyfile(source, target)\nprint(target.resolve())\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nif len(text) > 2000:\n    Path(\"result.json\").write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(\"result.json\").resolve())\nelse:\n    print(text)\n",
        "serveNote": "이 원시 텐서 릴리스는 fxbX 0.9.5의 일반 serve로 열 수 없어 샘플 서버 다운로드 1줄이 추가됩니다. Python 예제는 동봉 텐서를 호출합니다. 직접 입력·전처리는 아래 상세 안내를 확인하세요.",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0\nfxbx run depth-anything/Depth-Anything-V2-Small-hf --sample -o outputs.safetensors",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py depth-anything/Depth-Anything-V2-Small-hf --port 8000"
      },
      "introduction": {
        "title": "사진 한 장에서 가까운 곳과 먼 곳을 살펴보세요.",
        "about": "사진의 각 부분이 얼마나 가깝고 멀어 보이는지 상대 깊이 지도로 표현하는 모델입니다. 평면 이미지 속 공간의 앞뒤 관계를 살펴볼 수 있어요.",
        "use": "배경과 앞쪽 물체를 나누는 실험, 장면의 입체감 분석, 깊이 효과를 만드는 기능의 출발점으로 활용해 보세요. 실제 거리를 미터 단위로 측정하는 센서를 대신하지는 않습니다.",
        "performance": "518×518 BF16 입력을 지원합니다. 2026-11-19, 5번 RNGD 서버에서 원본 가중치로 검증했고 CPU 기준 상대 L2 오차는 0.0043이었습니다. 병합 실행은 요청당 31.9ms, NPU 실행 횟수는 268회였습니다. 이미지 전처리·다운로드·모델 적재 시간과는 구분된 기록입니다.",
        "version": "2026.4.0-depth518-bf16-fxbx2"
      }
    },
    "black-forest-labs/flux-3-image-klein": {
      "version": "2026.4.0-flux3-fxbx1",
      "author_sha256": "2924f79ead2de03c4aa1a64a62dc5231fd4dd604334e7e6676df3493d9eb8f51",
      "recipe": {
        "version": "2026.4.0-flux3-fxbx1",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nhf auth login\nfxbx run black-forest-labs/flux-3-image-klein --sample -o result.json",
        "rerun": "source fury/bin/activate\nfxbx run black-forest-labs/flux-3-image-klein --sample -o result.json",
        "activate": "source fury/bin/activate",
        "serve": "fxbx serve black-forest-labs/flux-3-image-klein --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nhf auth login\nfxbx serve black-forest-labs/flux-3-image-klein --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve black-forest-labs/flux-3-image-klein --port 8000",
        "python": "from pathlib import Path\nfrom shutil import copyfile\nimport json\nfrom urllib.request import Request, urlopen\n\nbase = \"http://127.0.0.1:8000\"\npayload = {'prompt': 'A small penguin on a sunny island', 'size': 1024, 'seed': 7, 'output': 'result.png'}\nrequest = Request(\n    base + '/predict', data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\n\n# Python도 같은 NPU 서버에서 실행합니다. 파일은 현재 폴더에 저장합니다.\ndef save_media(value):\n    if isinstance(value, dict):\n        for item in value.values():\n            save_media(item)\n    elif isinstance(value, list):\n        for item in value:\n            save_media(item)\n    elif isinstance(value, str) and len(value) < 4096 and \"\\n\" not in value:\n        source = Path(value)\n        if source.suffix.lower() in {\".png\", \".jpg\", \".glb\", \".obj\", \".ply\", \".safetensors\"} and source.is_file():\n            target = Path.cwd() / source.name\n            if source.resolve() != target.resolve():\n                copyfile(source, target)\n            print(target.resolve())\n\nsave_media(result)\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nif len(text) > 2000:\n    Path(\"result.json\").write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(\"result.json\").resolve())\nelse:\n    print(text)\n",
        "serveNote": "먼저 원본 Hugging Face 모델의 라이선스에 동의하고, fxbX를 실행하는 NPU 서버에서 같은 계정으로 hf auth login을 한 번 실행하세요. 기존 로그인은 다시 입력할 필요가 없습니다.",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2 pillow\nhf auth login\nfxbx run black-forest-labs/flux-3-image-klein --sample -o result.json",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2 pillow\nhf auth login\nfxbx serve black-forest-labs/flux-3-image-klein --port 8000"
      },
      "introduction": {
        "title": "상상한 장면을 더 크게, 한 장의 이미지로.",
        "about": "원하는 분위기와 장면을 문장으로 적으면 512×512 또는 1024×1024 이미지를 만들어 줍니다. 짧은 키워드만 쓰기보다 빛·구도·배경까지 자세히 묘사해 보세요.",
        "use": "콘텐츠 시안, 제품 연출 아이디어, 배경이나 일러스트의 분위기를 찾을 때 활용해 보세요. 이 패키지는 문장으로 이미지를 만드는 경로를 제공합니다.",
        "performance": "RNGD 새 프로세스 검증에서 텍스트 처리를 제외한 한 장 생성은 512 약 9.7초·1024 약 14.4초였습니다. 16단계 생성, 최대 240토큰이며 CPU 기준 대비 PSNR은 각각 27.31·29.88dB, SDK CPU 폴백은 0건이었습니다. 첫 다운로드·적재 시간은 별도입니다. 원본 HF 저장소의 라이선스 동의와 로그인이 필요합니다. BF16 병합 실행은 기준 영상과 수치 차이가 있습니다.",
        "version": "2026.4.0-flux3-fxbx1"
      }
    },
    "black-forest-labs/FLUX.2-klein-4B": {
      "version": "2026.4.0-klein4b-fxbx1-ctx2048",
      "author_sha256": "e07d750065f2ec16e8a83db36fe9e6564e1b948100966b8ee2a3e12c288a552f",
      "recipe": {
        "version": "2026.4.0-klein4b-fxbx1-ctx2048",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run black-forest-labs/FLUX.2-klein-4B --sample -o result.png",
        "rerun": "source fury/bin/activate\nfxbx run black-forest-labs/FLUX.2-klein-4B --sample -o result.png",
        "activate": "source fury/bin/activate",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade 'fxbx[weights]>=0.10.2' diffusers==0.41.0 furiosa-tcc==2026.4.0 furiosa-torch==2026.4.0 pillow==13.0.0 safetensors==0.8.0 transformers==5.20.2\nfxbx run black-forest-labs/FLUX.2-klein-4B --sample -o result.png",
        "serve": "fxbx serve black-forest-labs/FLUX.2-klein-4B --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve black-forest-labs/FLUX.2-klein-4B --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve black-forest-labs/FLUX.2-klein-4B --port 8000",
        "python": "from pathlib import Path\nimport base64\nimport json\nfrom urllib.request import Request, urlopen\n\npayload = {'prompt': 'A small red fox beside a mountain lake at sunrise, golden autumn trees',\n 'n': 1,\n 'size': '512x512',\n 'seed': 20261102,\n 'steps': 4}\n\nrequest = Request(\n    \"http://127.0.0.1:8000/v1/images/generations\", data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\noutput = Path(\"result.png\")\noutput.write_bytes(base64.b64decode(result[\"data\"][0][\"b64_json\"]))\nprint(output.resolve())",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade 'fxbx[weights]>=0.10.2' diffusers==0.41.0 furiosa-tcc==2026.4.0 furiosa-torch==2026.4.0 pillow==13.0.0 safetensors==0.8.0 transformers==5.20.2\nfxbx serve black-forest-labs/FLUX.2-klein-4B --port 8000",
        "serveNote": "",
        "openai": "# 추가 설치: python -m pip install openai\nfrom pathlib import Path\nimport base64\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://127.0.0.1:8000/v1\", api_key=\"fxbx\")  # 로컬 서버는 키를 확인하지 않습니다\nresult = client.images.generate(\n    prompt='A small red fox beside a mountain lake at sunrise, golden autumn trees',\n    n=1, size='512x512',\n    extra_body={'seed': 20261102, 'steps': 4},\n)\noutput = Path(\"result.png\")\noutput.write_bytes(base64.b64decode(result.data[0].b64_json))\nprint(output.resolve())"
      },
      "introduction": {
        "title": "FLUX.2 Klein 4B",
        "about": "문장으로 512×512 이미지를 생성합니다. 채팅 템플릿을 포함해 최대 2,048토큰을 받으며 각 요청은 들어갈 수 있는 가장 작은 검증 프로필을 사용합니다.",
        "use": "fxbX 0.10.2, Furiosa SDK 2026.4.0의 RNGD fusion 8에서 검증했습니다. 2,049토큰 요청은 실행 전에 거부되며, 같은 작업자로 다음 요청을 처리합니다.",
        "performance": "5번 RNGD에서 모델 적재 후 첫 짧은 요청은 74.4초, 이어서 보낸 2,048토큰 요청은 24.3초가 걸렸습니다. 캐시 상태가 다른 개별 관측값입니다.",
        "version": "2026.4.0-klein4b-fxbx1-ctx2048"
      }
    },
    "SupersonicLabs/Julia-1": {
      "version": "2026.4.0-choice40-fxbx2",
      "author_sha256": "769747c36fbcccb01fbeac2666ae00b351aa9304385200a48555c13a92d8a996",
      "recipe": {
        "version": "2026.4.0-choice40-fxbx2",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run SupersonicLabs/Julia-1 --sample",
        "rerun": "source fury/bin/activate\nfxbx run SupersonicLabs/Julia-1 --sample",
        "activate": "source fury/bin/activate",
        "serve": "fxbx serve SupersonicLabs/Julia-1 --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve SupersonicLabs/Julia-1 --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve SupersonicLabs/Julia-1 --port 8000",
        "python": "from pathlib import Path\nfrom shutil import copyfile\nimport json\nfrom urllib.request import Request, urlopen\n\nbase = \"http://127.0.0.1:8000\"\npayload = {'state': 'I was charged twice for the same order.', 'questions': {'team': {'type': 'choice', 'instructions': 'Which team should handle this request?', 'criteria': {'billing': 'Billing and payment disputes', 'shipping': 'Shipping and delivery', 'access': 'Account access and login'}}}}\nrequest = Request(\n    base + '/predict', data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\n\n# Python도 같은 NPU 서버에서 실행합니다. 파일은 현재 폴더에 저장합니다.\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nif len(text) > 2000:\n    Path(\"result.json\").write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(\"result.json\").resolve())\nelse:\n    print(text)\n",
        "serveNote": "",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2\nfxbx run SupersonicLabs/Julia-1 --sample",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2\nfxbx serve SupersonicLabs/Julia-1 --port 8000"
      },
      "introduction": {
        "title": "여러 선택지 사이에서 판단을 도와주는 모델이에요.",
        "about": "주어진 상황과 선택지를 살펴 의사결정에 사용할 출력을 만드는 모델입니다. 자유롭게 대화하는 챗봇보다는, 정해진 입력 안에서 선택을 평가하는 작은 판단 도구에 가까워요.",
        "use": "선택지 비교, 에이전트의 판단 흐름 실험, 의사결정 모델을 NPU에서 실행해 보고 싶을 때 적합합니다.",
        "performance": "40토큰 이하·질문 하나·선택지 3개의 BF16 프로필입니다. 2026-11-19, 5번 RNGD 서버에서 이전 FP32 릴리스와 문의 6개의 선택이 모두 같았고 확률 차이는 최대 0.012였습니다. 요청당 시간 중앙값은 245→16.5ms, NPU 실행 횟수는 2,047→162회로 줄었습니다. 원본 HF 가중치를 직접 받습니다. 토큰화와 확률 정규화는 호스트에서 수행하며, 자유 대화용 LLM 패키지는 아닙니다.",
        "version": "2026.4.0-choice40-fxbx2"
      }
    },
    "convaiinnovations/laya-typed-decisions": {
      "version": "2026.4.0-choice42-fxbx4",
      "author_sha256": "352a52452ee3d144f738e1348905bf268d23139b343178e000cd91571c30150b",
      "recipe": {
        "version": "2026.4.0-choice42-fxbx4",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run convaiinnovations/laya-typed-decisions --sample -o outputs.safetensors",
        "rerun": "source fury/bin/activate\nfxbx run convaiinnovations/laya-typed-decisions --sample -o outputs.safetensors",
        "activate": "source fury/bin/activate",
        "serve": "curl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py convaiinnovations/laya-typed-decisions --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py convaiinnovations/laya-typed-decisions --port 8000",
        "serveQuick": "source fury/bin/activate\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py convaiinnovations/laya-typed-decisions --port 8000",
        "python": "from pathlib import Path\nfrom shutil import copyfile\nimport json\nfrom urllib.request import Request, urlopen\n\nbase = \"http://127.0.0.1:8000\"\npayload = {'sample': True}\nrequest = Request(\n    base + '/predict', data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\n\n# Python도 같은 NPU 서버에서 실행합니다. 파일은 현재 폴더에 저장합니다.\nsource = Path(result[\"result_file\"])\ntarget = Path.cwd() / \"outputs.safetensors\"\nif source.resolve() != target.resolve():\n    copyfile(source, target)\nprint(target.resolve())\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nif len(text) > 2000:\n    Path(\"result.json\").write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(\"result.json\").resolve())\nelse:\n    print(text)\n",
        "serveNote": "이 원시 텐서 릴리스는 fxbX 0.9.5의 일반 serve로 열 수 없어 샘플 서버 다운로드 1줄이 추가됩니다. Python 예제는 동봉 텐서를 호출합니다. 직접 입력·전처리는 아래 상세 안내를 확인하세요.",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2\nfxbx run convaiinnovations/laya-typed-decisions --sample -o outputs.safetensors",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py convaiinnovations/laya-typed-decisions --port 8000"
      },
      "introduction": {
        "title": "상황을 읽고, 다음 행동을 고르는 실험을 해보세요.",
        "about": "상황에 대한 판단과 행동 선택을 다루는 의사결정 모델입니다. 사람이 읽는 긴 답변을 만드는 용도보다, 프로그램이 다음 단계를 정할 때 사용할 점수를 얻는 데 어울려요.",
        "use": "에이전트의 행동 선택, 규칙 기반 시스템과 모델 판단의 비교, 반복되는 의사결정 흐름을 시험할 때 활용할 수 있습니다.",
        "performance": "42토큰·선택지 3개의 BF16 프로필입니다. 2026-11-20, 5번 RNGD 서버에서 공개 fxbx 0.9.4와 원본 체크포인트로 검증했습니다. FP32와 같은 선택을 냈고 상대 L2 오차는 선택지 0.0083·질문 유형 0.0015였습니다. 장치에 올려 둔 입력 기준 요청당 6.9ms, 병합 묶음은 119개입니다. 입력 준비·다운로드·모델 적재 시간은 이 수치에 포함되지 않습니다.",
        "version": "2026.4.0-choice42-fxbx4"
      }
    },
    "Roboflow/rf-detr-seg-nano": {
      "version": "2026.4.0-seg312-fxbx3",
      "author_sha256": "ac4bee4bdd7643affc49e17ec12a64241ebf1e97d1494949fdc30dc8214f0dc2",
      "recipe": {
        "version": "2026.4.0-seg312-fxbx3",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run Roboflow/rf-detr-seg-nano --sample -o outputs.safetensors",
        "rerun": "source fury/bin/activate\nfxbx run Roboflow/rf-detr-seg-nano --sample -o outputs.safetensors",
        "activate": "source fury/bin/activate",
        "serve": "curl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py Roboflow/rf-detr-seg-nano --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py Roboflow/rf-detr-seg-nano --port 8000",
        "serveQuick": "source fury/bin/activate\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py Roboflow/rf-detr-seg-nano --port 8000",
        "python": "from pathlib import Path\nfrom shutil import copyfile\nimport json\nfrom urllib.request import Request, urlopen\n\nbase = \"http://127.0.0.1:8000\"\npayload = {'sample': True}\nrequest = Request(\n    base + '/predict', data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\n\n# Python도 같은 NPU 서버에서 실행합니다. 파일은 현재 폴더에 저장합니다.\nsource = Path(result[\"result_file\"])\ntarget = Path.cwd() / \"outputs.safetensors\"\nif source.resolve() != target.resolve():\n    copyfile(source, target)\nprint(target.resolve())\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nif len(text) > 2000:\n    Path(\"result.json\").write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(\"result.json\").resolve())\nelse:\n    print(text)\n",
        "serveNote": "이 원시 텐서 릴리스는 fxbX 0.9.5의 일반 serve로 열 수 없어 샘플 서버 다운로드 1줄이 추가됩니다. Python 예제는 동봉 텐서를 호출합니다. 직접 입력·전처리는 아래 상세 안내를 확인하세요.",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0\nfxbx run Roboflow/rf-detr-seg-nano --sample -o outputs.safetensors",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0\ncurl -fsSL https://furyawesome.softandsweet5.chatgpt.site/native-serve.py -o native-serve.py\npython native-serve.py Roboflow/rf-detr-seg-nano --port 8000"
      },
      "introduction": {
        "title": "물체를 찾는 데서 한 걸음 더, 윤곽까지 나눠보세요.",
        "about": "이미지 속 물체의 종류와 위치를 찾고, 물체가 차지하는 영역을 마스크로 구분하는 인스턴스 분할 모델입니다. 같은 종류의 물체가 여러 개 있어도 각각을 따로 다룰 수 있어요.",
        "use": "물체별 영역 선택, 이미지 분석, 배경과 물체를 구분하는 기능의 출발점으로 활용할 수 있습니다. 학습된 물체 종류 안에서 동작합니다.",
        "performance": "312×312 입력의 BF16 분할 모델입니다. 2026-11-20, 5번 RNGD 서버에서 FP32 검출 7개가 모두 짝지어졌고 최소 박스 IoU 0.940·마스크별 최소 IoU 0.987을 확인했습니다. 같은 세션에서 이전 FP32 릴리스는 73ms, 이번 릴리스는 약 21ms였습니다. 원본 HF 가중치를 직접 받고 병합 묶음 54개를 사용합니다. 전체 서비스의 응답 시간과는 구분해 보세요.",
        "version": "2026.4.0-seg312-fxbx3"
      }
    },
    "stabilityai/sdxl-turbo": {
      "version": "2026.4.0-sdxl-turbo-merged-lora-fxbx1",
      "author_sha256": "0d39ee1ec8e09a2385c48db884e3a6c486cf5d6f2749f8f1c1fabe2a279852f8",
      "recipe": {
        "version": "2026.4.0-sdxl-turbo-merged-lora-fxbx1",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run stabilityai/sdxl-turbo --sample -o result.png",
        "rerun": "source fury/bin/activate\nfxbx run stabilityai/sdxl-turbo --sample -o result.png",
        "activate": "source fury/bin/activate",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade 'fxbx[weights]>=0.10.0' diffusers==0.41.0 furiosa-tcc==2026.4.0 furiosa-torch==2026.4.0 transformers==5.20.2\nfxbx run stabilityai/sdxl-turbo --sample -o result.png",
        "serve": "fxbx serve stabilityai/sdxl-turbo --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve stabilityai/sdxl-turbo --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve stabilityai/sdxl-turbo --port 8000",
        "python": "from pathlib import Path\nimport json\nfrom urllib.request import Request, urlopen\nfrom shutil import copyfile\n\npayload = {'output': './result.png',\n 'prompt': 'A red fox sitting beside a mountain lake at sunrise',\n 'seed': 20261102,\n 'size': 512,\n 'steps': 1}\nfrom tempfile import mkdtemp\noutput_root = Path(mkdtemp(prefix=\"model-output-\", dir=Path.cwd()))\npayload[\"output\"] = str(output_root / 'result.png')\n\nrequest = Request(\n    \"http://127.0.0.1:8000/predict\", data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\nsource = Path(result['image_path'])\noutput = Path('result.png')\nif source.resolve() != output.resolve():\n    copyfile(source, output)\nprint(output.resolve())\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nfilename = \"result.json\"\nif len(text) > 2000:\n    Path(filename).write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(filename).resolve())\nelse:\n    print(text)",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade 'fxbx[weights]>=0.10.0' diffusers==0.41.0 furiosa-tcc==2026.4.0 furiosa-torch==2026.4.0 transformers==5.20.2\nfxbx serve stabilityai/sdxl-turbo --port 8000",
        "serveNote": ""
      },
      "introduction": {
        "title": "SDXL Turbo · 병합 NPU 실행과 선택형 LoRA",
        "about": "Powered by Stability AI. 문장을 512×512 이미지로 만드는 1스텝 모델입니다. Stability AI Community License 조건을 따릅니다.",
        "use": "문장 입력, 배치 1, 512×512, 1스텝·guidance 0 프로필입니다. 각 CLIP 토크나이저 기준 특수 토큰 포함 77토큰까지 받습니다. 원본 가중치는 첫 실행에 고정 리비전에서 별도 다운로드합니다. fxbX 서빙 화면에서 3D 렌더·종이공예·픽셀아트 스타일 LoRA를 선택적으로 가져올 수 있습니다. 기본은 LoRA 없음입니다.",
        "performance": "3번 RNGD: 적재 약 17.8초, 첫 요청 0.53초, 반복 5회 중앙값 0.52초. 기존 공개본 약 3.01초 대비 약 5.7배 빨랐습니다. CPU 기준 세 이미지 PSNR 28.29~32.48dB, 네 NPU 단계 확인·SDK CPU 폴백 0건. 작은 수용 테스트 결과이며 환경에 따라 달라집니다. 이 릴리스의 실행 프로그램은 동일하며 LoRA 변경에는 별도 가중치 준비 시간이 필요합니다. LoRA별 한 프롬프트만 NPU 시험했으며 한국어 이해 향상을 의미하지 않습니다.",
        "version": "2026.4.0-sdxl-turbo-merged-lora-fxbx1"
      }
    },
    "stabilityai/TripoSR": {
      "version": "2026.4.0-mesh256-fxbx6",
      "author_sha256": "71cac8ac8fc3ad92d6395c1f5a906e71f426a9128bf23fcc871a0b427046ba46",
      "recipe": {
        "version": "2026.4.0-mesh256-fxbx6",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run stabilityai/TripoSR --sample -o result.json",
        "rerun": "source fury/bin/activate\nfxbx run stabilityai/TripoSR --sample -o result.json",
        "activate": "source fury/bin/activate",
        "serve": "fxbx serve stabilityai/TripoSR --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve stabilityai/TripoSR --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve stabilityai/TripoSR --port 8000",
        "python": "from pathlib import Path\nfrom shutil import copyfile\nimport json\nfrom urllib.request import Request, urlopen\n\nbase = \"http://127.0.0.1:8000\"\nwith urlopen(base + \"/demo/config\", timeout=30) as reply:  # raises on an HTTP error status\n    config = json.load(reply)\npayload = config[\"example\"]  # 패키지에 동봉된 이미지\nrequest = Request(\n    base + '/demo/run', data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\n\n# Python도 같은 NPU 서버에서 실행합니다. 파일은 현재 폴더에 저장합니다.\ndef save_media(value):\n    if isinstance(value, dict):\n        for item in value.values():\n            save_media(item)\n    elif isinstance(value, list):\n        for item in value:\n            save_media(item)\n    elif isinstance(value, str) and len(value) < 4096 and \"\\n\" not in value:\n        source = Path(value)\n        if source.suffix.lower() in {\".png\", \".jpg\", \".glb\", \".obj\", \".ply\", \".safetensors\"} and source.is_file():\n            target = Path.cwd() / source.name\n            if source.resolve() != target.resolve():\n                copyfile(source, target)\n            print(target.resolve())\n\nsave_media(result)\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nif len(text) > 2000:\n    Path(\"result.json\").write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(\"result.json\").resolve())\nelse:\n    print(text)\n",
        "serveNote": "",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 huggingface-hub trimesh scikit-image xatlas moderngl pillow\nfxbx run stabilityai/TripoSR --sample -o result.json",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 huggingface-hub trimesh scikit-image xatlas moderngl pillow\nfxbx serve stabilityai/TripoSR --port 8000"
      },
      "introduction": {
        "title": "한 장의 사진에서 입체의 실마리를 찾아보세요.",
        "about": "물체 사진 한 장을 바탕으로 3D 형태를 추정하는 모델입니다. 평면 이미지에 보이지 않는 뒷면까지 추측해야 하므로, 정확한 도면보다는 입체 아이디어를 탐색하는 도구로 생각하면 좋아요.",
        "use": "3D 에셋의 초안이나 물체의 대략적인 형태를 잡고 싶을 때 활용할 수 있습니다.",
        "performance": "최신 fxbx6은 사진 한 장에서 256³ 격자 기반 메시와 2048px 텍스처가 담긴 GLB를 만듭니다. 3번 서버의 전체 생성 기록은 약 80초이며 텍스처 생성이 약 71초를 차지했습니다. 최신 장면 실행은 290→44.5ms로 줄었지만 전체 생성이 같은 배율로 빨라졌다는 뜻은 아닙니다. 원본 대비 메시 Chamfer 거리는 대각선의 0.33%였습니다. 신경망은 NPU, 메시 추출·UV·파일 저장은 CPU에서 처리하며 Mesa EGL이 필요합니다.",
        "version": "2026.4.0-mesh256-fxbx6"
      }
    },
    "giangndm/yolo11-onnx": {
      "version": "2026.4.0-opt3-fxbx1-setup1",
      "author_sha256": "f6e279e44345fd9510feddf62aaec448ef9d16aca08d468f6a6f90a4c8f05823",
      "recipe": {
        "version": "2026.4.0-opt3-fxbx1-setup1",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run giangndm/yolo11-onnx --sample",
        "rerun": "source fury/bin/activate\nfxbx run giangndm/yolo11-onnx --sample",
        "activate": "source fury/bin/activate",
        "serve": "fxbx serve giangndm/yolo11-onnx --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve giangndm/yolo11-onnx --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve giangndm/yolo11-onnx --port 8000",
        "python": "from pathlib import Path\nfrom shutil import copyfile\nimport json\nfrom urllib.request import Request, urlopen\n\nbase = \"http://127.0.0.1:8000\"\nwith urlopen(base + \"/demo/config\", timeout=30) as reply:  # raises on an HTTP error status\n    config = json.load(reply)\npayload = config[\"example\"]  # 패키지에 동봉된 이미지\nrequest = Request(\n    base + '/demo/run', data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\n\n# Python도 같은 NPU 서버에서 실행합니다. 파일은 현재 폴더에 저장합니다.\ndef save_media(value):\n    if isinstance(value, dict):\n        for item in value.values():\n            save_media(item)\n    elif isinstance(value, list):\n        for item in value:\n            save_media(item)\n    elif isinstance(value, str) and len(value) < 4096 and \"\\n\" not in value:\n        source = Path(value)\n        if source.suffix.lower() in {\".png\", \".jpg\", \".glb\", \".obj\", \".ply\", \".safetensors\"} and source.is_file():\n            target = Path.cwd() / source.name\n            if source.resolve() != target.resolve():\n                copyfile(source, target)\n            print(target.resolve())\n\nsave_media(result)\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nif len(text) > 2000:\n    Path(\"result.json\").write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(\"result.json\").resolve())\nelse:\n    print(text)\n",
        "serveNote": "",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2\nfxbx run giangndm/yolo11-onnx --sample",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.5\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2\nfxbx serve giangndm/yolo11-onnx --port 8000"
      },
      "introduction": {
        "title": "사진 속에 무엇이, 어디에 있는지 찾아드려요.",
        "about": "사람이나 차량처럼 학습된 종류의 물체를 찾아 이름과 사각형 위치로 알려주는 객체 탐지 모델입니다. 이미지를 통째로 이해하기보다, 눈여겨볼 대상을 빠르게 찾는 역할이에요.",
        "use": "사진 속 물체 수 세기, 영상 분석의 첫 단계, 관심 물체가 있는 장면을 골라내는 기능에 활용할 수 있습니다.",
        "performance": "이 패키지는 YOLO11n의 640×640 입력, 한 번에 이미지 1장으로 검증했습니다. 작은 탐지 모델이라 속도를 중시하는 작업의 출발점으로 적합하지만, 이 패키지의 FPS 측정값은 현재 소개에 없습니다. 영상 처리 속도에는 전처리와 후처리 시간도 포함해야 합니다.",
        "version": "2026.4.0-opt3-fxbx1-setup1"
      }
    },
    "Roboflow/rf-detr-base": {
      "version": "2026.4.0-base560-fxbx1",
      "author_sha256": "067000ab39e7a469f084ff29aee2158eff8e8227d3fe432d6996f7e9c86a6981",
      "recipe": {
        "version": "2026.4.0-base560-fxbx1",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install fxbx\nfxbx run Roboflow/rf-detr-base --sample -o result.safetensors",
        "rerun": "source fury/bin/activate\nfxbx run Roboflow/rf-detr-base --sample -o result.safetensors",
        "activate": "source fury/bin/activate",
        "serve": "hf download softandsweet/roboflow-rf-detr-base-rngd-fxbx rf-detr-base.fxbx predict.py sample.png --revision 7310361443ee13c22d2ef235c1953c2c4d980a46 --local-dir .\npython predict.py rf-detr-base.fxbx --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install fxbx\nhf download softandsweet/roboflow-rf-detr-base-rngd-fxbx rf-detr-base.fxbx predict.py sample.png --revision 7310361443ee13c22d2ef235c1953c2c4d980a46 --local-dir .\npython predict.py rf-detr-base.fxbx --port 8000",
        "serveQuick": "source fury/bin/activate\nhf download softandsweet/roboflow-rf-detr-base-rngd-fxbx rf-detr-base.fxbx predict.py sample.png --revision 7310361443ee13c22d2ef235c1953c2c4d980a46 --local-dir .\npython predict.py rf-detr-base.fxbx --port 8000",
        "python": "import json\nfrom pathlib import Path\nfrom urllib.request import Request, urlopen\n\nrequest = Request(\n    'http://127.0.0.1:8000/predict',\n    json.dumps({'image': str(Path('sample.png').resolve())}).encode(),\n    {'Content-Type': 'application/json'},\n)\nwith urlopen(request, timeout=30) as response:\n    result = json.load(response)\npath = Path('result.json')\npath.write_text(json.dumps(result, indent=2, ensure_ascii=False) + '\\n')\nprint(path.resolve())\n",
        "serveNote": "공개 검증한 샘플 서버를 사용합니다. Python에서 넘길 사진 경로는 서버가 읽을 수 있어야 하며, 결과 JSON은 호출한 현재 폴더에 저장됩니다.",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu torchvision==0.25.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.9\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2\nfxbx run Roboflow/rf-detr-base --sample -o result.safetensors",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu torchvision==0.25.0+cpu\npython -m pip install --upgrade \"fxbx[weights]==0.9.9\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 transformers==5.20.2\nhf download softandsweet/roboflow-rf-detr-base-rngd-fxbx rf-detr-base.fxbx predict.py sample.png --revision 7310361443ee13c22d2ef235c1953c2c4d980a46 --local-dir .\npython predict.py rf-detr-base.fxbx --port 8000"
      },
      "introduction": {
        "version": "2026.4.0-base560-fxbx1",
        "title": "사진 속 사람과 물체가 어디 있는지 찾아보세요.",
        "about": "사진 한 장에서 학습된 80개 COCO 범주의 물체를 찾아 이름·점수·좌표를 돌려줍니다.",
        "use": "사진 분류에 위치 정보가 필요하거나 관심 영역을 자르는 기능을 만들 때 쓸 수 있어요. 서빙 예제의 사진 경로를 바꾸면 내 사진을 분석할 수 있습니다.",
        "performance": "560×560 입력을 단일 RNGD에서 30회 재생한 그래프 지연은 P50 14.45ms, P95 14.53ms입니다. 전·후처리 시간은 별도입니다. CPU 폴백 0건을 확인했고, 실제 사진 두 장에서 CPU FP32 기준과 검출 클래스가 같았습니다. 최소 박스 IoU 0.9908, 최대 점수 차이 0.0028입니다."
      }
    },
    "Roboflow/rf-detr-nano": {
      "version": "2026.4.0-bf16-384-dag3-fxbx1",
      "author_sha256": "e265ea22a0e08fb313acc53d8be50e6495f83c5bc237dd3b48fa2cd6a06a09f5",
      "recipe": {
        "version": "2026.4.0-bf16-384-dag3-fxbx1",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run RF-DETR-Nano-BF16 --sample",
        "rerun": "source fury/bin/activate\nfxbx run RF-DETR-Nano-BF16 --sample",
        "activate": "source fury/bin/activate",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run RF-DETR-Nano-BF16 --sample",
        "serve": "fxbx serve Roboflow/rf-detr-nano@2026.4.0-bf16-384-dag3-fxbx1 --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve Roboflow/rf-detr-nano@2026.4.0-bf16-384-dag3-fxbx1 --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve Roboflow/rf-detr-nano@2026.4.0-bf16-384-dag3-fxbx1 --port 8000",
        "python": "from pathlib import Path\nimport json\nfrom urllib.request import Request, urlopen\nfrom zipfile import ZipFile\nfrom fxbex.hub import resolve_package\n\nwith ZipFile(resolve_package('RF-DETR-Nano-BF16')) as package:\n    Path('input-1-sample.png').write_bytes(package.read('assets/sample.png'))\n\npayload = {'image': str(Path('input-1-sample.png').resolve()), 'threshold': 0.3}\n\nrequest = Request(\n    \"http://127.0.0.1:8000/predict\", data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nfilename = \"result.json\"\nif len(text) > 2000:\n    Path(filename).write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(filename).resolve())\nelse:\n    print(text)",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve Roboflow/rf-detr-nano@2026.4.0-bf16-384-dag3-fxbx1 --port 8000",
        "serveNote": ""
      },
      "introduction": {
        "title": "RF-DETR Nano · BF16 고속 프로필 (장치 연결형)",
        "about": "사진에서 물체의 종류와 원본 픽셀 좌표를 찾습니다. 배치1, 모델 입력384×384. 임의 크기 사진을 CPU에서 변환하며 신경망은 컴파일된 SDK 유닛 3개를 RNGD NPU 위에서 이어 실행합니다. 위치·샘플링 좌표 계산 일부는 FP32로 계산합니다. 변환한 BF16 가중치를 패키지에 포함합니다(원본 Roboflow/rf-detr-nano, Apache-2.0). 원본 FP32와 이전 BF16(merged86) 릴리스는 별도로 유지됩니다.",
        "use": "검증 환경: Python 3.11.18, Furiosa Torch/TCC 2026.4.0, Torch 2.10.0+cpu, fxbX 0.10.2. 호환 SDK 환경에서 아래 venv를 만드세요. 기존 fxbX 설정이 다른 SDK Python을 지정했다면 활성화 후 export FXBEX_WORKER_PYTHON=\"$(python -c 'import sys; print(sys.executable)')\"를 실행하세요. 가중치가 패키지에 들어 있어 원본 체크포인트를 따로 받지 않습니다. HTTP의 image는 서버에 있는 사진의 절대 경로입니다. threshold 0..1, top_k 1..300.",
        "performance": "첫 호출·3회 워밍업을 제외한 신경망 반복 실행(CPU 픽셀 텐서→완료된 CPU logits/boxes, 적재·사진 전후처리 제외): 새 프로세스 번갈아 측정에서 이전 BF16 18.98~19.00ms → 이 릴리스 3.83~4.08ms, 약 4.7~5배. COCO2017 검증5,000장 AP: 원본 FP32 CPU 48.0233 → 이 릴리스 48.0377 (+0.0144점). 원본 기본 top300 후처리, COCOeval maxDets100. 로컬 상주 HTTP 25회 중 앞 3회 제외 중앙값13.03ms (p95 41.97ms), 첫 요청·거부 요청·적재 제외. HTTP에는 CPU 전후처리와 JSON이 포함되어 신경망 시간과 다르고 같은 서버의 다른 작업에 따라 변합니다.",
        "version": "2026.4.0-bf16-384-dag3-fxbx1"
      }
    },
    "timm/mobilenetv3_small_100.lamb_in1k": {
      "version": "2026.4.0-small224-fxbx1",
      "author_sha256": "c9126b9e969f9c2c1ecfdc5ff4a1d4cbba8ead4d18fb79f8ee38e3a132903004",
      "recipe": {
        "version": "2026.4.0-small224-fxbx1",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install fxbx\nfxbx run timm/mobilenetv3_small_100.lamb_in1k --sample -o scores.safetensors",
        "rerun": "source fury/bin/activate\nfxbx run timm/mobilenetv3_small_100.lamb_in1k --sample -o scores.safetensors",
        "activate": "source fury/bin/activate",
        "serve": "hf download softandsweet/timm-mobilenetv3-small-100-lamb-in1k-rngd-fxbx mobilenetv3-small-224.fxbx predict.py sample.png --revision 574a26cb2723f9df12afab8dc2ffa7e6598bb17e --local-dir .\npython predict.py mobilenetv3-small-224.fxbx --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install fxbx pillow\nhf download softandsweet/timm-mobilenetv3-small-100-lamb-in1k-rngd-fxbx mobilenetv3-small-224.fxbx predict.py sample.png --revision 574a26cb2723f9df12afab8dc2ffa7e6598bb17e --local-dir .\npython predict.py mobilenetv3-small-224.fxbx --port 8000",
        "serveQuick": "source fury/bin/activate\nhf download softandsweet/timm-mobilenetv3-small-100-lamb-in1k-rngd-fxbx mobilenetv3-small-224.fxbx predict.py sample.png --revision 574a26cb2723f9df12afab8dc2ffa7e6598bb17e --local-dir .\npython predict.py mobilenetv3-small-224.fxbx --port 8000",
        "python": "import base64\nimport json\nfrom pathlib import Path\nfrom urllib.request import Request, urlopen\n\nphoto = base64.b64encode(Path('sample.png').read_bytes()).decode()\nreq = Request('http://127.0.0.1:8000/predict', json.dumps({'image_base64': photo}).encode(),\n              {'Content-Type': 'application/json'})\nwith urlopen(req, timeout=30) as response:\n    print(json.load(response))\n",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install \"fxbx[weights]==0.9.9\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0\nfxbx run timm/mobilenetv3_small_100.lamb_in1k --sample -o scores.safetensors",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install \"fxbx[weights]==0.9.9\" furiosa-torch==2026.4.0 furiosa-tcc==2026.4.0 pillow\nhf download softandsweet/timm-mobilenetv3-small-100-lamb-in1k-rngd-fxbx mobilenetv3-small-224.fxbx predict.py sample.png --revision 574a26cb2723f9df12afab8dc2ffa7e6598bb17e --local-dir .\npython predict.py mobilenetv3-small-224.fxbx --port 8000",
        "serveNote": "localhost에 실행한 분류 서버에 사진을 보내면 상위 5개 클래스 번호와 점수를 받습니다."
      },
      "introduction": {
        "version": "2026.4.0-small224-fxbx1",
        "title": "사진에 무엇이 담겨 있는지 분류해 보세요.",
        "about": "사진 한 장을 ImageNet-1k의 1,000개 범주로 분류합니다. 상위 5개 클래스 번호와 점수를 확인할 수 있어요.",
        "use": "사진 정리나 이미지 검색의 첫 단계에 쓸 수 있어요. 샘플을 내 사진으로 바꿔 분류 결과를 확인해 보세요.",
        "performance": "단일 RNGD에서 224×224 이미지의 그래프 추론은 P50 76.36ms, P95 76.77ms입니다. 이미지 전처리와 결과 변환은 별도입니다. 실제 사진 두 장의 Top-5 순서가 CPU와 같았고 CPU 폴백은 0건이었습니다."
      }
    },
    "google/siglip-base-patch16-224": {
      "version": "2026.4.0-bf16-224-fxbx1",
      "author_sha256": "6f0c90243bd3698ba7c2d285a1c42688e20aec0787269625762324a0a3aca872",
      "recipe": {
        "version": "2026.4.0-bf16-224-fxbx1",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install fxbx\nfxbx run siglip-base-patch16-224 --sample",
        "rerun": "source fury/bin/activate\nfxbx run siglip-base-patch16-224 --sample",
        "activate": "source fury/bin/activate",
        "serve": "fxbx serve siglip-base-patch16-224 --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install fxbx\nfxbx serve siglip-base-patch16-224 --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve siglip-base-patch16-224 --port 8000",
        "python": "import json\nfrom urllib.request import Request, urlopen\n\ndata = {\"image\": \"sample\", \"texts\": [\"a photo of a cat\", \"a photo of a golden retriever dog\"]}\nrequest = Request(\"http://127.0.0.1:8000/predict\", json.dumps(data).encode(),\n                  {\"Content-Type\": \"application/json\"})\nwith urlopen(request, timeout=30) as response:\n    print(json.dumps(json.load(response), ensure_ascii=False, indent=2))\n",
        "serveNote": "샘플 사진과 설명 후보를 보내면 입력 순서의 점수와 점수가 가장 높은 후보를 받습니다.",
        "detailSetup": "/path/to/sdk/python -m pip install 'fxbx==0.9.9' 'transformers==5.22.1' 'pillow==13.0.0' 'safetensors==0.8.0' 'sentencepiece==0.2.1' 'protobuf==6.33.5'\nFXBEX_WORKER_PYTHON=/path/to/sdk/python fxbx run siglip-base-patch16-224 --sample",
        "detailServe": "/path/to/sdk/python -m pip install 'fxbx==0.9.9' 'transformers==5.22.1' 'pillow==13.0.0' 'safetensors==0.8.0' 'sentencepiece==0.2.1' 'protobuf==6.33.5'\nFXBEX_WORKER_PYTHON=/path/to/sdk/python fxbx serve siglip-base-patch16-224 --port 8000"
      },
      "introduction": {
        "version": "2026.4.0-bf16-224-fxbx1",
        "title": "이 사진에 어떤 설명이 가장 잘 어울릴까요?",
        "about": "사진 한 장과 여러 설명의 유사도를 비교해, 가장 어울리는 설명을 골라줘요. 사진과 텍스트를 각각 BF16 인코더로 처리합니다.",
        "use": "사진 정리, 검색 후보 순서 매기기, 상품 사진에 어울리는 설명 고르기에 쓸 수 있어요. 내 사진이라면 Base64 이미지와 최대 8개 설명 후보를 보내세요.",
        "performance": "단일 RNGD에서 인코더 후속 호출 중앙값은 이미지 587.5ms, 텍스트 174.0ms였습니다. 사진 두 장에서 CPU와 검색 순위가 같았고 로짓 최대 차이는 0.04768, SDK CPU 폴백은 0건이었습니다."
      }
    },
    "PaddlePaddle/PP-OCRv5_mobile_det_onnx": {
      "version": "2026.4.0-ocrv5-mobile-fxbx1",
      "author_sha256": "09ed8174020eeff71dea1bcd1b69cbf8e51bee42c857c4dbfa68cd3be40e510c",
      "recipe": {
        "version": "2026.4.0-ocrv5-mobile-fxbx1",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install fxbx\nfxbx run PaddlePaddle/PP-OCRv5_mobile_det_onnx --sample",
        "rerun": "source fury/bin/activate\nfxbx run PaddlePaddle/PP-OCRv5_mobile_det_onnx --sample",
        "activate": "source fury/bin/activate",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade 'fxbx[weights]>=0.9.9' furiosa-tcc==2026.4.0 furiosa-torch==2026.4.0 fxbx==0.9.9 numpy==2.3.5 opencv-contrib-python==4.10.0.84 paddlex==3.7.2 pillow==13.0.0 pyclipper==1.4.0 pyyaml==6.0.2 safetensors==0.8.0 shapely==2.2.0\nfxbx run PaddlePaddle/PP-OCRv5_mobile_det_onnx --sample",
        "serve": "fxbx serve PaddlePaddle/PP-OCRv5_mobile_det_onnx --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install fxbx\nfxbx serve PaddlePaddle/PP-OCRv5_mobile_det_onnx --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve PaddlePaddle/PP-OCRv5_mobile_det_onnx --port 8000",
        "python": "from pathlib import Path\nimport json\nfrom urllib.request import Request, urlopen\n\nrequest = Request(\n    \"http://127.0.0.1:8000/predict\", data=json.dumps({\"image\": \"sample\"}).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=120) as response:  # raises on an HTTP error status\n    body = json.load(response)\ntext = body[\"text\"]\nif len(text) > 2000:\n    Path(\"result.txt\").write_text(text, encoding=\"utf-8\")\n    print(Path(\"result.txt\").resolve())\nelse:\n    print(text)",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.10.0+cpu\npython -m pip install --upgrade 'fxbx[weights]>=0.9.9' furiosa-tcc==2026.4.0 furiosa-torch==2026.4.0 fxbx==0.9.9 numpy==2.3.5 opencv-contrib-python==4.10.0.84 paddlex==3.7.2 pillow==13.0.0 pyclipper==1.4.0 pyyaml==6.0.2 safetensors==0.8.0 shapely==2.2.0\nfxbx serve PaddlePaddle/PP-OCRv5_mobile_det_onnx --port 8000",
        "serveNote": "처음 설치할 때는 접힌 환경 안내의 SDK와 OCR 후처리 의존성을 먼저 준비하세요."
      },
      "introduction": {
        "title": "문서 사진에서 글자와 위치를 함께 찾아요",
        "about": "사진 속 글자를 옮겨 적거나, 문서에서 글자가 있는 위치를 함께 얻고 싶을 때 쓰는 OCR 모델입니다. 글자 영역을 찾는 모델과 줄별로 읽는 모델을 한 파일에 담아 한 장의 RNGD에서 실행합니다.",
        "use": "영수증·문서 처리의 작은 프로토타입이나 OCR 파이프라인 비교에 활용하세요. 영어 샘플과 원본 중국어 페이지, 빈 페이지를 확인했습니다. 320×320 탐지와 48×320 인식의 고정 프로필이므로 큰 문서의 작은 글자는 잘릴 수 있고, 모든 언어의 정확도를 보장하는 평가 결과는 아닙니다.",
        "performance": "검증 서버의 따뜻한 전체 요청 중앙값은 샘플 0.880초, 원본 문서 1.067초, 빈 페이지 0.316초였습니다. 이미지 전처리와 박스·문자열 후처리를 포함한 시간입니다. 전체 추적에 NPU Task 49,184건이 기록됐고 모델 CPU 폴백·실행 중 컴파일·미추적 단계는 0건이었습니다.",
        "version": "2026.4.0-ocrv5-mobile-fxbx1"
      }
    },
    "ultralytics/assets": {
      "version": "2026.4.0-yolo26n-bf16-r2",
      "author_sha256": "561ebe9d942c9fe870362f03cb93dfa883ccdb26f9cc056391f7738dec4a028f",
      "recipe": {
        "version": "2026.4.0-yolo26n-bf16-r2",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run YOLO26n-BF16 --sample",
        "rerun": "source fury/bin/activate\nfxbx run YOLO26n-BF16 --sample",
        "activate": "source fury/bin/activate",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run YOLO26n-BF16 --sample"
      },
      "introduction": {
        "title": "YOLO26n BF16 · 사진 속 물체를 FP32보다 빠르게 찾기",
        "about": "사람, 버스, 자동차, 동물 등 COCO 80종 물체를 찾아 위치와 신뢰도를 알려주는 작은 탐지 모델의 BF16 버전입니다. 입력 사진을 분석합니다.",
        "use": "카메라 화면의 물체 수를 세거나 사람·차량 탐지 기능을 시제품에 붙일 때 활용하세요. 입력은 중앙을 잘라 640×640으로 맞추며 결과 좌표도 이 크롭 기준입니다. 이전 FP32 게시본(2026.4.0-yolo26n-coarse10-fxbx2)과 입력·출력 형식이 같습니다.",
        "performance": "단일 RNGD, NPU 배치 1, 같은 조건 비교에서 이미지 한 장 호출 24.4ms(FP32 게시본 31.4ms), 연속 32프레임 96.7 FPS(FP32 58.2 FPS)였습니다. 신경망 본체의 NPU 실행은 7.4ms이며 CPU가 다음 3프레임을 병렬로 준비합니다. 한 장 호출은 이미지 열기·크롭 등 CPU 작업이 시간의 대부분입니다. COCO val2017 5000장 AP 0.2753으로 FP32 CPU 기준 0.2775보다 0.0022 낮습니다. CPU 폴백과 실행 중 컴파일은 없으며 HTTP 서빙은 검증하지 않았습니다.",
        "version": "2026.4.0-yolo26n-bf16-r2"
      }
    },
    "SupersonicLabs/Julia-2": {
      "version": "long32k-0.1",
      "author_sha256": "d5774c16f62eea67ab2934a16ce45ab2b185e5264982c008c6058ca066cb07dd",
      "recipe": {
        "version": "long32k-0.1",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run Julia-2 --sample",
        "rerun": "source fury/bin/activate\nfxbx run Julia-2 --sample",
        "activate": "source fury/bin/activate",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run Julia-2 --sample",
        "serve": "fxbx serve SupersonicLabs/Julia-2@long32k-0.1 --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve SupersonicLabs/Julia-2@long32k-0.1 --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve SupersonicLabs/Julia-2@long32k-0.1 --port 8000",
        "python": "from pathlib import Path\nimport json\nfrom urllib.request import Request, urlopen\n\npayload = {'questions': {'team': {'criteria': {'billing': 'Payments: charges, refunds, '\n                                                'invoices',\n                                     'tech': 'Technical support: login, app errors'},\n                        'instructions': 'Which team should handle this ticket?',\n                        'type': 'choice'}},\n 'state': {'ticket': 'I was charged twice for my subscription and want a refund.'}}\n\nrequest = Request(\n    \"http://127.0.0.1:8000/predict\", data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nfilename = \"result.json\"\nif len(text) > 2000:\n    Path(filename).write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(filename).resolve())\nelse:\n    print(text)",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve SupersonicLabs/Julia-2@long32k-0.1 --port 8000",
        "serveNote": ""
      },
      "introduction": {
        "title": "Julia-2 · 긴 입력(최대 32768토큰)을 읽고 선택지 확률을 알려주는 결정 모델",
        "about": "상황 설명(텍스트 또는 JSON)과 질문을 받아, 질문마다 각 선택지의 확률과 가장 가능성 높은 선택지를 알려주는 Julia-2 결정 모델의 RNGD BF16 버전입니다. 글을 생성하지 않고 선택지 확률만 계산합니다. 텍스트·JSON 경로만 포함하며 이미지·오디오·라이브 입력은 없습니다. 원본 체크포인트는 DRAFT 상태입니다(Apache-2.0).",
        "use": "고객 문의 분류, 긴 로그나 티켓 기록을 읽고 담당 팀·긴급 여부를 고르는 일에 쓰세요. 프롬프트 한도는 32768토큰이며 넘는 입력은 자르지 않고 오류로 거절합니다. 32769~262144토큰은 검증하지 않았습니다. 패키지에 실행 가능한 파이썬(FHA 런타임 소스와 어댑터)이 들어 있으므로 신뢰하는 게시자의 파일만 쓰세요.",
        "performance": "단일 RNGD에서 첫 실행은 모델 적재·준비에 약 3.6분 걸립니다. 적재 뒤 짧은 입력 한 건은 약 0.1~0.7초, 8203토큰 입력에 질문 2개는 약 13초였습니다. 앞부분은 64토큰 묶음으로 처리해 약 4k토큰 7초, 8k 12초, 16k 25초, 32k 61초(청크 구간만, 측정)이고, 남는 토큰과 질문별 꼬리는 토큰당 약 85ms로 하나씩 처리해 최대 약 5초가 더해집니다. 확률은 CPU fp32 기준과 짧은 입력에서 최대 0.0019, 8203토큰 입력에서 최대 0.0049 차이였습니다. 읽기 헤드는 BF16이며(원본은 fp32) 패키지 경로의 최장 검증 입력은 8203토큰, 32769토큰은 청크 런타임 단독 측정입니다. CPU 폴백과 실행 중 컴파일은 없으며 HTTP 서빙(fxbx serve, fxbx 0.10.10 이상)은 검증했습니다. 32,542토큰 요청이 약 47초, 21,142토큰 요청이 약 24초에 처리됐고, 32768토큰을 넘는 요청은 잘라내지 않고 400으로 거절합니다. fxbx 0.10.9 이하에서는 서버가 요청 본문을 64KiB(약 14,000토큰)로 제한하므로 fxbx를 최신으로 올려 쓰세요.",
        "version": "long32k-0.1"
      }
    },
    "Qwen/Qwen4-35B-A3B": {
      "version": "ctx96k-0.2",
      "author_sha256": "958333fdf64b875961ac01ebced48b1e083f565315552bd640562402423eb28b",
      "recipe": {
        "version": "ctx96k-0.2",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run Qwen/Qwen4-35B-A3B --sample",
        "rerun": "source fury/bin/activate\nfxbx run Qwen/Qwen4-35B-A3B --sample",
        "activate": "source fury/bin/activate",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run Qwen/Qwen4-35B-A3B --sample",
        "serve": "fxbx serve Qwen/Qwen4-35B-A3B@ctx96k-0.2 --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve Qwen/Qwen4-35B-A3B@ctx96k-0.2 --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve Qwen/Qwen4-35B-A3B@ctx96k-0.2 --port 8000",
        "python": "from pathlib import Path\nimport json\nfrom urllib.request import Request, urlopen\n\npayload = {'model': 'Qwen/Qwen4-35B-A3B',\n 'messages': [{'content': 'What is 2+2? Reply briefly.', 'role': 'user'}]}\n\nrequest = Request(\n    \"http://127.0.0.1:8000/v1/chat/completions\", data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\ntext = result[\"choices\"][0][\"message\"][\"content\"]\nfilename = \"result.txt\"\nif len(text) > 2000:\n    Path(filename).write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(filename).resolve())\nelse:\n    print(text)",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve Qwen/Qwen4-35B-A3B@ctx96k-0.2 --port 8000",
        "serveNote": "fxbx 0.10.22 이상에서 OpenAI 호환 API(스트리밍·도구 호출)를 쓸 수 있습니다. 첫 실행은 원본 파일 약 114GB를 받고 가중치를 변환해 20분 이상 걸리며, 이후에는 적재에 약 20초(fxbx 0.10.24)가 듭니다. 공유 서버에서 8000번 포트가 사용 중이면 --port 8009처럼 다른 번호로 서버를 띄우고 아래 코드의 주소도 같은 번호로 바꾸세요.",
        "openai": "# 추가 설치: python -m pip install openai\nimport json\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://127.0.0.1:8000/v1\", api_key=\"fxbx\")  # 로컬 서버는 키를 확인하지 않습니다\nMODEL = \"Qwen/Qwen4-35B-A3B\"\nquestion = [{\"role\": \"user\", \"content\": \"KTX로 서울에서 부산까지 얼마나 걸려? 한 문장으로 답해줘.\"}]\n\n# 1) 기본 호출: 답은 content, 추론 과정은 reasoning_content에 따로 담겨 옵니다.\nreply = client.chat.completions.create(model=MODEL, messages=question)\nmessage = reply.choices[0].message\nprint(\"추론:\", getattr(message, \"reasoning_content\", None))\nprint(\"답변:\", message.content)\nprint(\"토큰:\", reply.usage.prompt_tokens, \"+\", reply.usage.completion_tokens)\n\n# 2) 스트리밍: 생각하는 동안은 reasoning_content, 답을 쓰는 동안은 content가 도착합니다.\nstream = client.chat.completions.create(model=MODEL, messages=question, stream=True,\n                                        stream_options={\"include_usage\": True})\nanswering = False\nfor chunk in stream:\n    if not chunk.choices:\n        continue\n    delta = chunk.choices[0].delta\n    if delta.content and not answering:\n        answering = True\n        print(\"\\n[답변]\")\n    print(getattr(delta, \"reasoning_content\", None) or delta.content or \"\", end=\"\", flush=True)\nprint()\n\n# 3) 도구 호출: 모델이 함수를 고르면 결과를 tool 메시지로 돌려보내 최종 답을 받습니다.\ntools = [{\"type\": \"function\", \"function\": {\n    \"name\": \"get_weather\", \"description\": \"도시의 현재 날씨를 알려줍니다\",\n    \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}]\nmessages = [{\"role\": \"user\", \"content\": \"서울 날씨 알려줘. 도구를 사용해.\"}]\nfirst = client.chat.completions.create(model=MODEL, messages=messages, tools=tools).choices[0]\nif first.finish_reason == \"tool_calls\":\n    call = first.message.tool_calls[0]\n    print(\"호출:\", call.function.name, json.loads(call.function.arguments))\n    messages += [first.message.model_dump(exclude_none=True),\n                 {\"role\": \"tool\", \"tool_call_id\": call.id, \"content\": \"맑음, 21도\"}]\n    print(client.chat.completions.create(model=MODEL, messages=messages, tools=tools).choices[0].message.content)\n\n# 4) 샘플링과 멀티턴: temperature·top_p·seed를 지정할 수 있고, 이전 대화를 messages에 이어 붙이면 됩니다.\nmessages = [{\"role\": \"system\", \"content\": \"항상 한국어로 짧게 답하세요.\"}] + question\nanswer = client.chat.completions.create(model=MODEL, messages=messages, temperature=0.7, top_p=0.9, seed=1)\nmessages += [{\"role\": \"assistant\", \"content\": answer.choices[0].message.content},\n             {\"role\": \"user\", \"content\": \"돌아오는 편은?\"}]\nprint(client.chat.completions.create(model=MODEL, messages=messages).choices[0].message.content)"
      },
      "introduction": {
        "title": "긴 글을 읽고 생각한 뒤 답하는 대화 모델이에요.",
        "about": "Alibaba Qwen 팀의 Qwen4-35B-A3B(전문가 혼합 방식, 총 35B 중 토큰당 약 3B 사용)를 Furiosa RNGD 한 장에서 실행합니다. 답하기 전에 추론 과정을 먼저 씁니다. 라이선스는 Apache-2.0입니다.",
        "use": "텍스트 대화만 지원합니다. OpenAI 호환 API로 스트리밍과 도구 호출을 쓸 수 있습니다(fxbx 0.10.22). n>1, response_format, logprobs, 이미지 입력, /v1/completions, 임베딩은 지원하지 않고 오류로 거절합니다. 입력과 출력 합이 98304토큰 이하여야 하고 한 번에 한 요청을 처리합니다. 추론이 출력 토큰을 먼저 쓰므로 max_tokens를 지정한다면 수백 이상으로 하세요(생략하면 최대 4096). 패키지는 35MB이고, 첫 실행에 원본 파일 약 114GB를 받아 가중치를 변환합니다(저장 약 34GB, 약 20분 이상).",
        "performance": "프롬프트를 32토큰씩 처리합니다. 4,096토큰 프롬프트의 첫 처리는 약 22초(이전 릴리스 116초), 34,000토큰은 약 3분(이전 22분)입니다. 생성은 토큰당 짧은 대화에서 약 18ms, 3,500토큰 문맥에서 약 41ms입니다. 이전 릴리스(같은 조건에서 약 20ms, 44ms)와 거의 같고, 빨라진 것은 프롬프트를 읽는 부분입니다. 같은 앞부분을 다시 보내면 저장한 상태를 재사용합니다.",
        "version": "ctx96k-0.2"
      }
    },
    "baidu/Unlimited-SVG": {
      "version": "2026.4.0-bf16-1024-kv32k-fxbx4",
      "author_sha256": "f550df895e4f59fc281a0106f2b78ec3cb5be50f4d0f5a0b6aa562d7c9048476",
      "recipe": {
        "version": "2026.4.0-bf16-1024-kv32k-fxbx4",
        "setup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run Unlimited-SVG-BF16 --sample -o result.svg",
        "rerun": "source fury/bin/activate\nfxbx run Unlimited-SVG-BF16 --sample -o result.svg",
        "activate": "source fury/bin/activate",
        "detailSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx run Unlimited-SVG-BF16 --sample -o result.svg",
        "serve": "fxbx serve baidu/Unlimited-SVG@2026.4.0-bf16-1024-kv32k-fxbx4 --port 8000",
        "serveSetup": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve baidu/Unlimited-SVG@2026.4.0-bf16-1024-kv32k-fxbx4 --port 8000",
        "serveQuick": "source fury/bin/activate\nfxbx serve baidu/Unlimited-SVG@2026.4.0-bf16-1024-kv32k-fxbx4 --port 8000",
        "python": "from pathlib import Path\nimport json\nfrom urllib.request import Request, urlopen\nfrom shutil import copyfile\nfrom zipfile import ZipFile\nfrom fxbex.hub import resolve_package\n\nwith ZipFile(resolve_package('Unlimited-SVG-BF16')) as package:\n    Path('input-1-sample.png').write_bytes(package.read('assets/sample.png'))\n\npayload = {'image': str(Path('input-1-sample.png').resolve()), 'max_new_tokens': 30000}\n\nrequest = Request(\n    \"http://127.0.0.1:8000/predict\", data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nwith urlopen(request, timeout=600) as response:  # raises on an HTTP error status\n    result = json.load(response)\nsource = Path(result['image_path'])\noutput = Path('result.svg')\nif source.resolve() != output.resolve():\n    copyfile(source, output)\nprint(output.resolve())\ntext = json.dumps(result, ensure_ascii=False, indent=2)\nfilename = \"result.json\"\nif len(text) > 2000:\n    Path(filename).write_text(text + \"\\n\", encoding=\"utf-8\")\n    print(Path(filename).resolve())\nelse:\n    print(text)",
        "detailServe": "python -m venv fury\nsource fury/bin/activate\npython -m pip install --upgrade fxbx\nfxbx serve baidu/Unlimited-SVG@2026.4.0-bf16-1024-kv32k-fxbx4 --port 8000",
        "serveNote": ""
      },
      "introduction": {
        "title": "Unlimited-SVG · BF16 이미지→SVG (장치 연결형)",
        "about": "이미지를 넣으면 그 이미지를 다시 그리는 SVG 코드를 생성합니다(원본 baidu/Unlimited-SVG, MIT). 이미지는 회색으로 채워 1024×1024로 맞추고(원본 README 예시는 2048×2048이라 작은 글씨·가는 선은 덜 담길 수 있음), 프롬프트는 원본과 같은 `<image> SVG:` 고정, greedy 생성, 배치 1입니다. SAM 비전 인코더·CLIP+projector·DeepSeek-V2 MoE 언어 모델(KV 32,768)을 컴파일된 SDK 유닛 27개로 나눠 RNGD NPU 한 장에서 이어 실행합니다. 토큰화·임베딩 조회·이미지 행 배치·마스크·argmax는 호스트가 처리합니다. 모델 가중치는 패키지에 넣지 않고, 처음 적재할 때 원본 체크포인트를 받아 그대로(MoE 전문가는 쌓아서) NPU에 올립니다.",
        "use": "검증 환경: Python 3.11.18, Furiosa Torch/TCC 2026.4.0, Torch 2.10.0+cpu, fxbX 0.10.20. 패키지는 약 0.18GB이고, 처음 적재할 때 원본 baidu/Unlimited-SVG@b6398465 체크포인트(6.7GB)를 Hugging Face 캐시로 받아 SHA-256을 확인합니다. HTTP의 image는 서버에 있는 이미지의 절대 경로입니다. max_new_tokens는 1..32,492(KV 32,768에서 프롬프트 276토큰 제외)이며 원본 README는 복잡한 이미지에 1만 토큰 이상이 필요할 수 있다며 30,000을 쓰고, 예제도 30,000입니다. 넘으면 HTTP 400으로 거절하고 같은 서버에서 다음 요청은 정상 처리됩니다. 결과의 svg는 생성된 첫 <svg>…</svg>이고, SVG가 파싱되면 그 파일 경로 image_path도 돌려주며, fxbx run -o result.svg로 바로 저장됩니다(fxbx 0.10.20 이상). NPU 메모리를 약 6.4GB(가중치, prefill·decode 공유) + KV 캐시 최대 약 3.8GB 씁니다.",
        "performance": "동봉 샘플(logo.png) 한 장 기준. fxbx serve 상주 HTTP: 요청당 약 26~27초(2,309토큰, 생성 토큰당 약 11ms, 비전·prefill 약 1초 포함), 2회 측정. 패키지와 원본 체크포인트가 캐시에 있을 때 서버 준비 약 20초이며, 처음에는 원본 6.7GB 다운로드 시간이 더해집니다. 같은 서버의 다른 작업에 따라 변합니다. 샘플은 2,309토큰에서 종료 토큰으로 끝나고 SVG가 XML로 파싱되며, 가중치를 내장했던 이전 릴리스와 같은 SVG를 냅니다. 원본 HF 모델(BF16 CPU, greedy)과는 앞 58토큰이 같고 이후 색상 숫자 등 근소한 차이로 갈라집니다. 다른 이미지·품질 지표는 검증하지 않았습니다.",
        "version": "2026.4.0-bf16-1024-kv32k-fxbx4"
      }
    }
  }
};
