// Frozen public policy 2026-12-04, captured from the AWS-era /privacy build.
// Do not import current processor data, contacts, or document constants here.
export function AwsPrivacy20261204() {
  return (
    <div className={"consent-document-content"}>
      <p className={"consent-document-meta"}>{"문서 버전 "}{"2026-12-04"}{" · 시행일 "}{"2026-12-04"}</p>
      <p>{"서비스 \"명로\"를 운영하는 "}{"백민하"}{"은 서비스 제공을 위해 필요한 범위에서 개인정보를 처리합니다."}</p>
      <h2>{"개인정보 처리 항목과 보유기간"}</h2>
      <div className={"consent-table-wrapper"}>
        <table className={"consent-processing-table"}>
          <caption className={"sr-only"}>{"명로 개인정보 처리 항목과 보유기간"}</caption>
          <thead>
            <tr>
              <th scope={"col"}>{"처리 목적"}</th>
              <th scope={"col"}>{"처리 항목"}</th>
              <th scope={"col"}>{"처리 근거"}</th>
              <th scope={"col"}>{"보유기간·삭제 기준"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope={"row"}>{"소셜 로그인과 계정 식별"}</th>
              <td data-label={"처리 항목"}>{"명로 사용자 식별자, OAuth 제공자와 제공자 사용자 식별자, 계정 생성·변경 시각"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"리딩 크레딧과 서비스 상태 관리"}</th>
              <td data-label={"처리 항목"}>{"무료·유료 크레딧 잔액, 무료 크레딧 기준일, 리딩 생성 상태와 사용 크레딧"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"만 19세 이상 이용자격 확인"}</th>
              <td data-label={"처리 항목"}>{"만 19세 이상 확인 여부, 정책 버전, 확인 시각·방법, 가입 시도 세대 식별자"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제. 생년월일과 신분증 정보는 수집하지 않음"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"약관과 AI 국외이전 동의 이력 관리"}</th>
              <td data-label={"처리 항목"}>{"문서 종류·버전, 동의 또는 철회 동작, 발생 시각·방법"}</td>
              <td data-label={"처리 근거"}>{"이용자 동의 이행과 철회 상태 관리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"타로 리딩 생성·저장·조회"}</th>
              <td data-label={"처리 항목"}>{"리딩·요청 식별자, 리딩 종류·스프레드·버전, 카드 식별자·위치·방향, 원문 미포함 입력 식별값, 제목·결과·상태·오류 코드·크레딧 비용, 모델·프롬프트 등 생성 정보"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"개별 리딩 삭제 또는 계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"사주 리딩 생성·저장·조회"}</th>
              <td data-label={"처리 항목"}>{"대상 연도, 확정 기둥·일간·오행·십성·합충·대운·세운·불확실성 등 최소 계산정보, 계산 기준(하루 경계·균시차·좌표 단위), HMAC 방식 원문 미포함 입력 식별값, 리딩 결과·상태·생성 정보"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"개별 리딩 삭제 또는 계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"AI 리딩 요청 처리"}</th>
              <td data-label={"처리 항목"}>{"이용자가 작성한 질문·선택지·관심 분야"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"요청 처리 완료 시 명로 서버에서 폐기. 명로 데이터베이스와 운영 로그에는 저장하지 않음. OpenAI의 보유기간은 아래 OpenAI AI 리딩 국외이전 항목을 따름"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"사주 계산"}</th>
              <td data-label={"처리 항목"}>{"양력 생년월일, 출생시각 또는 출생시각 정확도, 출생 시·도와 출생 시·군·구(선택), 대운 계산 기준(성별), 계산 방식 설정(하루 경계·균시차)"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"사주 계산 요청 처리 완료 시 폐기. 명로 데이터베이스에 저장하지 않고 OpenAI에도 전송하지 않음"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"무료 만세력 계산(비회원 포함)"}</th>
              <td data-label={"처리 항목"}>{"양력 생년월일, 출생시각 또는 출생시각 정확도, 출생 시·도와 출생 시·군·구(선택), 대운 계산 기준(성별), 계산 방식 설정(하루 경계·균시차), 계산할 월운 연도"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"계산 요청 처리 완료 시 폐기. 계정과 연결하지 않으며 명로 데이터베이스와 운영 로그에 저장하지 않고 OpenAI에도 전송하지 않음"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"만세력 입력을 AI 사주로 이어가기"}</th>
              <td data-label={"처리 항목"}>{"무료 만세력에 입력한 생년월일·출생시각 정확도와 시각·출생 시·도와 시·군·구·대운 계산 기준·계산 방식 설정, 보관 시각"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"명로 서버에는 보내지 않고 현재 브라우저 탭에만 보관. 로그인과 AI 사주 이용 동의를 마치면 삭제하며, 30분이 지난 값은 쓰지 않고 삭제. 탭을 닫으면 브라우저가 삭제"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"로그인과 가입 대기 세션"}</th>
              <td data-label={"처리 항목"}>{"로그인 세션의 명로 사용자 식별자와 권한, 가입 대기 중 OAuth 제공자·제공자 사용자 식별자·access token·가입 시도 식별자"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"30분 미사용 시 만료. 로그아웃·가입 완료·취소·계정 삭제 또는 비영속 Redis 재시작 시 삭제"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"무료 오늘의 운세 이어보기"}</th>
              <td data-label={"처리 항목"}>{"한국 날짜, SHA-256 계정 범위값 또는 비회원 구분, 뽑기 식별자, 카드·콘텐츠 식별자와 버전"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"명로 서버에는 저장하지 않고 현재 브라우저에만 저장. 날짜가 지난 뒤 다음 페이지 방문 시 삭제하며, 계정 삭제 성공 시 현재 브라우저의 해당 계정 값 삭제"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"일반 문의와 개인정보 권리행사 처리"}</th>
              <td data-label={"처리 항목"}>{"발신자 이름·이메일 주소, 메일 제목·본문·첨부파일, 수신 주소·메시지 식별자·메일 인증 및 전달 정보, 답변과 권리행사 처리 이력"}</td>
              <td data-label={"처리 근거"}><a href={"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제15조 제1항 제4호"}</a>{"에 따른 계약 이행 및 이용자 요청 처리"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"문의 처리를 완료한 날부터 최대 30일 이내에 대화·첨부파일·답변 사본을 Workspace Gmail에서 영구 삭제. 법령상 보존 의무 또는 실제 진행 중인 분쟁 대응에 필요한 자료는 해당 사유가 끝날 때까지 필요한 범위에서 별도 보관한 뒤 삭제"}{". 외부 사업자의 삭제 절차는 아래 문의 이메일(일반 문의·개인정보 권리행사) 국외 처리 항목을 따름"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"서비스 보안과 오류·장애 대응"}</th>
              <td data-label={"처리 항목"}>{"오류가 발생한 경우의 리딩 식별자, 모델·리딩 종류·종료 사유·응답 크기·토큰 사용량 등 진단정보"}</td>
              <td data-label={"처리 근거"}>{"개인정보 보호법 제15조 제1항 제6호에 따른 서비스의 안정적 운영과 정당한 이익"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"명로는 로그 event 시각부터 최대 30일 동안만 운영 조회·이용. 30일 경과 시 CloudWatch 보유 정책에 따라 만료·삭제 대상으로 표시되며, 공급자 시스템의 물리적 삭제는 통상 추가 72시간 이내에 처리되나 드물게 더 오래 걸릴 수 있음"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"로그인과 무료 만세력 요청 남용 방지"}</th>
              <td data-label={"처리 항목"}>{"접속 IP 주소를 비밀키로 변환한 해시값과 요청 횟수. IP 주소 자체는 저장하지 않음"}</td>
              <td data-label={"처리 근거"}>{"개인정보 보호법 제15조 제1항 제6호에 따른 서비스의 안정적 운영과 정당한 이익"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"1분 후 자동 삭제. 비영속 Redis 재시작 시 삭제"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"방문 통계 분석(Google Analytics)"}</th>
              <td data-label={"처리 항목"}>{"Google Analytics 쿠키(_ga 등)의 임의 식별값, 방문한 페이지 주소(리딩·기록 식별자는 일반화하고 캠페인 태그 외 쿼리 제외)와 제목, 유입 경로(이전 사이트 주소의 도메인, 캠페인 태그), 기기·브라우저·운영체제·화면 정보, 접속 IP로 추정한 국가·지역(IP 주소는 Google Analytics에 저장되지 않음), 오늘의 카드 뽑기·공유, 띠별 운세 열람·공유, AI 리딩 시작·완료, 로그인 시작(로그인 수단)·회원 가입 완료 등 행동 종류와 발생 시각"}{". "}{"질문·선택지·관심 분야, 출생정보, 리딩·기록 식별자, 명로 사용자 식별자와 이메일은 Google Analytics로 보내지 않음"}</td>
              <td data-label={"처리 근거"}>{"개인정보 보호법 제15조 제1항 제6호에 따른 서비스 이용 통계 분석과 개선의 정당한 이익"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"Google Analytics의 이벤트 단위 데이터는 수집 후 2개월이 지나면 자동 삭제. 개인을 식별할 수 없는 집계 보고서는 그 이후에도 남을 수 있음. 쿠키는 마지막 방문부터 최대 2년간 브라우저에 남으며 이용자가 언제든 삭제할 수 있음"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"OpenAI를 통한 AI 리딩 생성"}</th>
              <td data-label={"처리 항목"}>{"질문·선택지·관심 분야, 카드 선택정보, 최소 사주 계산정보"}</td>
              <td data-label={"처리 근거"}><a href={"https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029331979"} rel={"noreferrer"} target={"_blank"}>{"개인정보 보호법 제28조의8 제1항 제1호"}</a>{"에 따른 국외이전 별도 동의"}</td>
              <td data-label={"보유기간·삭제 기준"}>{"오남용 감시 로그 최대 30일, 적용되는 프롬프트 캐시 최대 24시간. 법적 의무가 있거나 서비스 또는 제3자를 위해로부터 보호하기 위해 합리적으로 필요한 경우 더 오래 보관될 수 있음"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>{"운영 데이터베이스에서는 즉시 삭제되며 서비스에서 개별 복구할 수 없습니다. 재해복구용 자동 백업에는 최대 7일간 잔존할 수 있고, 해당 기간이 지나면 자동 삭제됩니다."}</p>
      <p>{"원본 출생정보는 사주 계산과 AI에 전달할 최소 계산정보 생성 과정에서만 일시적으로 처리합니다. 무료 만세력 계산도 같은 방식으로 요청 처리 중에만 사용하고 계정과 연결하지 않습니다. 질문·선택지·관심 분야와 원본 출생정보는 명로 데이터베이스와 운영 로그에 남기지 않습니다."}</p>
      <h2>{"개인정보 처리업무 위탁"}</h2>
      <p>{"명로는 서비스 제공에 필요한 다음 업무를 외부 사업자에게 위탁합니다. 수탁자가 업무에 필요한 범위를 넘어 개인정보를 처리하지 않도록 계약과 서비스 설정을 통해 관리합니다."}</p>
      <div className={"consent-table-wrapper"}>
        <table className={"consent-processing-table"}>
          <caption>{"명로가 직접 이용하는 개인정보 처리 수탁자"}</caption>
          <thead>
            <tr>
              <th scope={"col"}>{"수탁자"}</th>
              <th scope={"col"}>{"위탁업무"}</th>
              <th scope={"col"}>{"보유·이용기간"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope={"row"}>{"Amazon Web Services Korea LLC"}</th>
              <td data-label={"위탁업무"}>{"Front 호스팅·콘텐츠 전송·API 요청 중계, Backend·세션·데이터베이스·자동 백업·운영 로그 인프라 제공"}</td>
              <td data-label={"보유·이용기간"}>{"요청 중계 정보는 요청 처리에 필요한 동안, 저장 정보는 위 처리 항목별 보유기간 동안"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"OpenAI OpCo, LLC"}</th>
              <td data-label={"위탁업무"}>{"이용자가 요청한 AI 타로·사주 리딩 생성"}</td>
              <td data-label={"보유·이용기간"}>{"아래 OpenAI 국외이전 세부 내용의 보유·이용 기간에 따름"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"Google Asia Pacific Pte. Ltd."}</th>
              <td data-label={"위탁업무"}>{"문의 이메일(일반 문의·개인정보 권리행사)·첨부파일·답변 및 처리 이력의 수신·저장·열람·회신과 서비스 유지·보안"}</td>
              <td data-label={"보유·이용기간"}>{"아래 문의 이메일(일반 문의·개인정보 권리행사) 국외 처리 항목의 명로 보유기간과 Google 복구·삭제 기준에 따름"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"Google LLC"}</th>
              <td data-label={"위탁업무"}>{"방문자 수, 유입 경로와 주요 기능 이용 횟수 등 서비스 이용 통계 분석"}{"(Google Analytics)"}</td>
              <td data-label={"보유·이용기간"}>{"아래 Google Analytics 방문 통계의 국외 처리 항목의 보유·이용 기간에 따름"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>{"AWS와 OpenAI의 서비스 제공에는 각 사업자가 공개한 계열사·하위처리자가 참여할 수 있습니다. AWS의 현재 하위처리자는 "}{" "}<a href={"https://aws.amazon.com/compliance/sub-processors/"} rel={"noreferrer"} target={"_blank"}>{"AWS 하위처리자 목록"}</a>{"에서 확인할 수 있고, OpenAI의 처리자는 아래 표에서 확인할 수 있습니다."}</p>
      <h2>{"AWS 인프라의 국외 처리"}</h2>
      <p>{"명로의 주된 Front 서버·Backend·세션·데이터베이스·운영 로그 처리 및 저장 위치는 대한민국 서울 리전입니다. 다만 Front 콘텐츠 전송과 API 요청 중계 과정에서는 이용자 접속 위치에 따라 국외의 AWS CloudFront 엣지 로케이션과 AWS가 공개한 서비스 제공 계열사·하위처리자가 관여할 수 있습니다. 모든 이용자 요청이 국외에서 처리되는 것은 아닙니다."}</p>
      <dl>
        <div>
          <dt>{"수탁자"}</dt>
          <dd>{"Amazon Web Services Korea LLC"}</dd>
        </div>
        <div>
          <dt>{"주소"}</dt>
          <dd>{"대한민국 서울특별시 강남구 테헤란로 231, 센터필드 EAST 12층 (06142)"}</dd>
        </div>
        <div>
          <dt>{"개인정보 문의"}</dt>
          <dd>{"aws-korea-privacy@amazon.com"}</dd>
        </div>
        <div>
          <dt>{"주된 처리 위치"}</dt>
          <dd>{"대한민국(Front 서버(Amplify)·Backend·Redis·RDS·CloudWatch는 서울 리전 ap-northeast-2)"}</dd>
        </div>
        <div>
          <dt>{"추가 처리 가능 위치"}</dt>
          <dd>{"이용자와 가까운 AWS CloudFront 엣지 로케이션 소재국 및 AWS가 공개한 서비스 제공 계열사·하위처리자 소재국"}</dd>
        </div>
        <div>
          <dt>{"처리 항목"}</dt>
          <dd>{"세션 식별자, 계정·크레딧·동의·리딩 정보, 요청 중 일시 처리되는 질문·선택지·관심 분야와 원본 출생정보, 최소 사주 계산정보, 요청 제한용 IP 해시값, 서비스 요청·응답 및 최소 운영 로그"}</dd>
        </div>
        <div>
          <dt>{"시기·방법"}</dt>
          <dd>{"서비스 이용 시 암호화된 네트워크를 통해 AWS 인프라로 전송·처리"}</dd>
        </div>
        <div>
          <dt>{"목적"}</dt>
          <dd>{"Front 호스팅·콘텐츠 전송·API 요청 중계, Backend·세션·데이터베이스·자동 백업·운영 로그 인프라 제공"}</dd>
        </div>
        <div>
          <dt>{"보유·이용 기간"}</dt>
          <dd>{"요청 중계 정보는 요청 처리에 필요한 동안, 저장 정보는 위 처리 항목별 보유기간 동안 처리한 뒤 삭제"}</dd>
        </div>
        <div>
          <dt>{"거부 방법·절차"}</dt>
          <dd>{"서비스 이용 전에는 접속을 중단하고, 이용 중에는 계정 설정에서 계정을 삭제하거나 개인정보 권리행사 이메일(privacy@myeongro.com)로 요청"}</dd>
        </div>
        <div>
          <dt>{"거부 효과"}</dt>
          <dd>{"AWS 인프라는 명로 서비스 제공에 필수이므로 국외 처리를 거부하면 명로의 웹 서비스 전체를 이용할 수 없음. 다만 개인정보 권리행사 이메일(privacy@myeongro.com)을 통한 권리행사와 계정 삭제 요청은 가능"}</dd>
        </div>
      </dl>
      <p>{"위 AWS 국외 처리는 서비스 계약의 이행을 위한 처리위탁·보관에 해당하며, 개인정보 보호법 제28조의8 제1항 제3호 가목에 따라 이 처리방침으로 공개합니다. CloudFront의 처리 국가는 이용자 접속 위치와 AWS 네트워크 운영에 따라 달라질 수 있으며, "}{" "}<a href={"https://aws.amazon.com/cloudfront/features/"} rel={"noreferrer"} target={"_blank"}>{"AWS의 현재 엣지 로케이션 목록"}</a>{"에서 확인할 수 있습니다. AWS 정보 최종 확인일은 "}{"2026-10-02"}{"입니다."}</p>
      <h2>{"문의 이메일(일반 문의·개인정보 권리행사) 국외 처리"}</h2>
      <p>{"서비스 이용에 관한 일반 문의와 개인정보 권리행사 메일은 싱가포르 소재 Google Asia Pacific Pte. Ltd.의 Google Workspace를 통해 아래 공개된 위치에서 처리될 수 있습니다. 이 처리는 이용자가 요청한 서비스 문의·권리행사 처리에 필요한 위탁·보관으로, 개인정보 보호법 제28조의8 제1항 제3호 가목에 따라 이 처리방침으로 공개합니다. CDPA는 처리 계약이며 그 수락 자체가 국외이전의 법적 근거를 대신하지 않습니다."}</p>
      <dl>
        <div>
          <dt>{"처리 항목"}</dt>
          <dd>{"발신자 이름·이메일 주소, 메일 제목·본문·첨부파일, 수신 주소·메시지 식별자·메일 인증 및 전달 정보, 답변과 권리행사 처리 이력"}</dd>
        </div>
        <div>
          <dt>{"시기·방법"}</dt>
          <dd>{"이용자가 일반 문의(contact@myeongro.com) 또는 개인정보 권리행사(privacy@myeongro.com) 메일을 보내거나 명로가 답변할 때 Google Workspace에서 직접 수신·저장·회신. 일반 문의 주소는 개인정보 권리행사 메일을 처리하는 동일 Workspace 사용자의 별칭이며 각 문의 주소로 회신. Workspace 메일함 접속에는 HTTPS 암호화 통신을 사용하며 Cloudflare Email Routing과 개인 Gmail 전달은 사용하지 않음"}</dd>
        </div>
        <div>
          <dt>{"명로 보유기간"}</dt>
          <dd>{"문의 처리를 완료한 날부터 최대 30일 이내에 대화·첨부파일·답변 사본을 Workspace Gmail에서 영구 삭제. 법령상 보존 의무 또는 실제 진행 중인 분쟁 대응에 필요한 자료는 해당 사유가 끝날 때까지 필요한 범위에서 별도 보관한 뒤 삭제"}</dd>
        </div>
        <div>
          <dt>{"거부 방법·절차"}</dt>
          <dd>{"메일 전송 전 발송을 중단하여 국외 처리를 거부하거나, 전송 후 privacy@myeongro.com으로 삭제 요청"}</dd>
        </div>
        <div>
          <dt>{"거부 효과"}</dt>
          <dd>{"메일 국외 처리를 거부하면 이메일을 통한 문의·권리행사는 처리할 수 없음. 서비스 화면에서 제공하는 리딩 삭제, 계정 삭제와 AI 국외이전 동의 철회 기능은 계속 이용 가능"}</dd>
        </div>
      </dl>
      <p><strong>{"Google Workspace"}</strong></p>
      <dl>
        <div>
          <dt>{"수탁자"}</dt>
          <dd>{"Google Asia Pacific Pte. Ltd."}</dd>
        </div>
        <div>
          <dt>{"주소"}</dt>
          <dd>{"70 Pasir Panjang Road, #03-71, Mapletree Business City II Singapore 117371"}</dd>
        </div>
        <div>
          <dt>{"개인정보 문의"}</dt>
          <dd><a href={"https://support.google.com/a/contact/googlecloud_dpr"} rel={"noreferrer"} target={"_blank"}>{"Google Workspace 개인정보 담당팀 문의"}</a>{" (Workspace 관리자 로그인 필요). 이용자는 명로 문의처를 통해 권리를 행사할 수 있습니다."}</dd>
        </div>
        <div>
          <dt>{"계약 법인 소재국과 처리 위치"}</dt>
          <dd>{"싱가포르(직접 수탁자의 계약 법인 소재국). 실제 처리 가능 위치는 아래 역할별 국가 참조"}</dd>
        </div>
        <div>
          <dt>{"처리 목적"}</dt>
          <dd>{"문의 이메일(일반 문의·개인정보 권리행사)·첨부파일·답변 및 처리 이력의 수신·저장·열람·회신과 서비스 유지·보안"}</dd>
        </div>
        <div>
          <dt>{"보유·이용 기간"}</dt>
          <dd>{"명로의 보관기간 종료 시 Gmail에서 영구 삭제. 휴지통에서 제거된 데이터에도 최대 25일의 관리자 복구 가능 기간이 있음. 고객이 복구할 수 없는 상태의 삭제 지시 후 Google은 원칙적으로 최대 180일 이내에 시스템에서 삭제하며 법령상 보존 예외가 있음. 명로는 보유기한이 끝난 문의를 통상적인 운영 목적으로 복구하지 않음"}</dd>
        </div>
      </dl>
      <p>{"Business Starter에는 명로가 한국 저장 리전을 지정하지 않았습니다. 아래 국가는 공개 자료 기준 처리 가능 위치이며 모든 처리자가 모든 문의를 처리하거나 모든 국가에 저장되는 것은 아닙니다. 국내 처리 가능 위치인 대한민국은 국외 국가와 구분합니다."}</p>
      <div className={"consent-table-wrapper"}>
        <table className={"consent-processing-table consent-processor-table"}>
          <caption>{"Google Workspace 문의 메일 처리 역할과 처리 가능 국가"}</caption>
          <thead>
            <tr>
              <th scope={"col"}>{"역할·처리자"}</th>
              <th scope={"col"}>{"국외 처리 가능 국가"}</th>
              <th scope={"col"}>{"국내 처리 가능 위치"}</th>
              <th scope={"col"}>{"목적·적용 조건"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope={"row"}>{"데이터센터 운영·저장 가능 위치"}<br />{"Google 계열사 및 Google 공개 데이터센터"}</th>
              <td data-label={"국외 처리 가능 국가"}>{"미국, 캐나다, 멕시코, 칠레, 벨기에, 덴마크, 핀란드, 독일, 아일랜드, 네덜란드, 영국, 일본, 싱가포르, 대만"}</td>
              <td data-label={"국내 처리 가능 위치"}>{"해당 역할의 공개 위치 없음"}</td>
              <td data-label={"목적·적용 조건"}>{"메일 데이터 저장 인프라 운영·유지"}{". "}{"공개 데이터센터와 Core Services 공통 데이터센터 운영 위치. 개발 중인 위치는 제외하며 데이터센터 운영 인력의 업무에는 고객 데이터 접근이 필요하지 않음"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"서비스 유지보수"}<br />{"Google 계열사"}</th>
              <td data-label={"국외 처리 가능 국가"}>{"아르헨티나, 호주, 벨기에, 브라질, 캐나다, 칠레, 프랑스, 독일, 홍콩, 인도, 아일랜드, 이스라엘, 이탈리아, 일본, 멕시코, 네덜란드, 뉴질랜드, 폴란드, 싱가포르, 스페인, 스웨덴, 스위스, 대만, 영국, 미국"}</td>
              <td data-label={"국내 처리 가능 위치"}>{"대한민국"}</td>
              <td data-label={"목적·적용 조건"}>{"시스템 개발·유지보수 및 장애 해결"}{". "}{"문제 해결에 필요한 경우 제한적이고 승인된 데이터 접근 가능"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"조건부 기술 지원"}<br />{"Google 계열사 및 공식 목록의 Core Services 공통 기술 지원 하위처리자"}</th>
              <td data-label={"국외 처리 가능 국가"}>{"아르헨티나, 호주, 벨기에, 브라질, 불가리아, 캐나다, 칠레, 콜롬비아, 엘살바도르, 프랑스, 독일, 홍콩, 인도, 아일랜드, 이스라엘, 이탈리아, 일본, 말레이시아, 멕시코, 네덜란드, 뉴질랜드, 필리핀, 폴란드, 루마니아, 싱가포르, 스페인, 스리랑카, 스웨덴, 스위스, 대만, 영국, 미국"}</td>
              <td data-label={"국내 처리 가능 위치"}>{"대한민국"}</td>
              <td data-label={"목적·적용 조건"}>{"고객이 요청한 기술 지원"}{". "}{"지원 요청 시 적용 가능. 제3자 지원 사업자의 고객 데이터 접근은 고객이 지원 과정에서 명시적으로 허용한 경우로 제한"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"조건부 보안 위험 탐지"}<br />{"Wipro LLC 및 해당 계열사"}</th>
              <td data-label={"국외 처리 가능 국가"}>{"인도, 필리핀, 미국"}</td>
              <td data-label={"국내 처리 가능 위치"}>{"해당 역할의 공개 위치 없음"}</td>
              <td data-label={"목적·적용 조건"}>{"계정 침해·오남용 징후 검토"}{". "}{"침해·오남용이 의심되는 계정의 의심스러운 검색어에 한정한 검토"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>{"수령 법인은 "}<a href={"https://cloud.google.com/terms/google-entity"} rel={"noreferrer"} target={"_blank"}>{"Google 계약 법인 안내"}</a>{", "}{" "}{"적용 처리자의 이름·국가·업무는 "}<a href={"https://workspace.google.com/intl/en/terms/subprocessors/"} rel={"noreferrer"} target={"_blank"}>{"Google Workspace 공식 하위처리자 목록"}</a>{", "}{" "}{"저장 인프라는 "}<a href={"https://datacenters.google/locations/"} rel={"noreferrer"} target={"_blank"}>{"Google 공개 데이터센터 위치"}</a>{"를 참고합니다. "}{" "}{"AppSheet와 명로가 사용하지 않는 Assured Support 전용 업무 및 개발 중인 데이터센터는 위 표에서 제외했습니다. 하위처리자 원문 갱신일 "}{"2026-07-23"}{" · 명로 최종 확인일 "}{"2026-10-06"}{"."}</p>
      <p>{"관리자 복구와 공급자 삭제 완료 기간은 "}<a href={"https://workspace.google.com/learn-more/security/security-whitepaper/data-recovery/"} rel={"noreferrer"} target={"_blank"}>{"Google Workspace 복구·삭제 안내"}</a>{"와 "}{" "}<a href={"https://cloud.google.com/terms/data-processing-addendum"} rel={"noreferrer"} target={"_blank"}>{"Google Cloud 데이터 처리 부속약정(CDPA) 제6조"}</a>{"를 따릅니다. 명로의 최대 30일 보관 상한은 모든 공급자 사본이 30일 안에 물리적으로 삭제된다는 뜻이 아닙니다."}</p>
      <h2>{"Google Analytics 방문 통계의 국외 처리"}</h2>
      <p>{"명로는 방문자 수와 유입 경로, 주요 기능의 이용 횟수를 파악해 서비스를 개선하기 위해 Google Analytics를 사용합니다. 이용자가 명로 페이지를 열면 브라우저가 Google Analytics 쿠키를 저장하고 아래 정보를 Google로 직접 전송합니다. 명로는 Google 신호와 광고 개인화 기능을 사용하지 않으며, Google Analytics 정보를 광고에 이용하지 않습니다."}</p>
      <dl>
        <div>
          <dt>{"이전받는 자(수탁자)"}</dt>
          <dd>{"Google LLC"}</dd>
        </div>
        <div>
          <dt>{"주소"}</dt>
          <dd>{"1600 Amphitheatre Parkway, Mountain View, CA 94043, USA"}</dd>
        </div>
        <div>
          <dt>{"개인정보 문의"}</dt>
          <dd><a href={"https://support.google.com/policies/contact/general_privacy_form"} rel={"noreferrer"} target={"_blank"}>{"Google 개인정보 문의 양식"}</a></dd>
        </div>
        <div>
          <dt>{"이전 국가"}</dt>
          <dd>{"미국 등 Google이 데이터센터를 운영하는 국가"}</dd>
        </div>
        <div>
          <dt>{"이전 항목"}</dt>
          <dd>{"Google Analytics 쿠키(_ga 등)의 임의 식별값, 방문한 페이지 주소(리딩·기록 식별자는 일반화하고 캠페인 태그 외 쿼리 제외)와 제목, 유입 경로(이전 사이트 주소의 도메인, 캠페인 태그), 기기·브라우저·운영체제·화면 정보, 접속 IP로 추정한 국가·지역(IP 주소는 Google Analytics에 저장되지 않음), 오늘의 카드 뽑기·공유, 띠별 운세 열람·공유, AI 리딩 시작·완료, 로그인 시작(로그인 수단)·회원 가입 완료 등 행동 종류와 발생 시각"}</dd>
        </div>
        <div>
          <dt>{"보내지 않는 정보"}</dt>
          <dd>{"질문·선택지·관심 분야, 출생정보, 리딩·기록 식별자, 명로 사용자 식별자와 이메일은 Google Analytics로 보내지 않음"}</dd>
        </div>
        <div>
          <dt>{"시기·방법"}</dt>
          <dd>{"이용자가 명로 페이지를 열거나 위 기능을 사용할 때 이용자의 브라우저에서 Google로 암호화된 네트워크를 통해 전송"}</dd>
        </div>
        <div>
          <dt>{"목적"}</dt>
          <dd>{"방문자 수, 유입 경로와 주요 기능 이용 횟수 등 서비스 이용 통계 분석"}</dd>
        </div>
        <div>
          <dt>{"보유·이용 기간"}</dt>
          <dd>{"Google Analytics의 이벤트 단위 데이터는 수집 후 2개월이 지나면 자동 삭제. 개인을 식별할 수 없는 집계 보고서는 그 이후에도 남을 수 있음. 쿠키는 마지막 방문부터 최대 2년간 브라우저에 남으며 이용자가 언제든 삭제할 수 있음"}</dd>
        </div>
        <div>
          <dt>{"거부 방법·절차"}</dt>
          <dd>{"브라우저 설정에서 쿠키를 차단하거나 삭제하고, Google이 제공하는 Google Analytics 차단 브라우저 부가기능을 설치해 수집을 거부"}</dd>
        </div>
        <div>
          <dt>{"거부 효과"}</dt>
          <dd>{"방문 통계 수집을 거부해도 명로의 모든 기능을 그대로 이용할 수 있음"}</dd>
        </div>
      </dl>
      <p>{"Google이 이 정보를 처리하는 방식은 "}{" "}<a href={"https://policies.google.com/technologies/partner-sites"} rel={"noreferrer"} target={"_blank"}>{"Google 서비스를 사용하는 사이트의 정보 이용 방식"}</a>{"에서, Google의 데이터센터 위치는 "}{" "}<a href={"https://datacenters.google/locations/"} rel={"noreferrer"} target={"_blank"}>{"Google 데이터센터 위치"}</a>{"에서 확인할 수 있습니다. 수집 거부용 부가기능은 "}{" "}<a href={"https://tools.google.com/dlpage/gaoptout"} rel={"noreferrer"} target={"_blank"}>{"Google Analytics 차단 브라우저 부가기능"}</a>{"에서 설치할 수 있습니다. Google Analytics 정보 최종 확인일은 "}{"2026-11-27"}{"입니다."}</p>
      <h2>{"OpenAI AI 리딩 국외이전"}</h2>
      <p>{"AI 리딩 생성에는 OpenAI OpCo, LLC의 Global API를 사용합니다. 아래 국외이전 세부 내용은 로그인하지 않아도 언제든 확인할 수 있습니다."}</p>
      <h2>{"이전되는 개인정보 항목"}</h2>
      <ul>
        <li>{"이용자가 작성한 타로·사주 질문과 선택지"}</li>
        <li>{"타로 카드 선택 정보와 리딩 유형"}</li>
        <li>{"사주 원본 출생정보로 명로 서버에서 계산한 확정 기둥·일간·오행·십성·합충·현재 대운·세운·불확실성 등의 최소 명식 정보와 관심 분야"}</li>
      </ul>
      <p>{"원본 생년월일, 출생시각과 출생 시·도, 로그인 이메일, OAuth 식별자, 명로 사용자 ID와 사용자 연계 safety_identifier는 OpenAI API에 전송하지 않습니다."}</p>
      <h2>{"이전 국가"}</h2>
      <p>{"직접 이전받는 자의 소재국이자 주된 고지 국가는 미국입니다. 다만 Global API는 미국에서만 처리되는 서비스가 아니며, 아래 OpenAI 계열사와 하위처리자의 공개 처리 가능 국가에서 처리될 수 있습니다."}</p>
      <p>{"국외 처리 가능 국가: "}{"미국, 아일랜드, 영국, 일본, 호주, 브라질, 캐나다, 프랑스, 독일, 인도, 인도네시아, 이탈리아, 멕시코, 네덜란드, 노르웨이, 폴란드, 싱가포르, 남아프리카공화국, 스페인, 스웨덴, 스위스, 아랍에미리트, 말레이시아, 핀란드, 필리핀"}</p>
      <p>{"국내 처리 가능 위치: "}{"대한민국"}</p>
      <div className={"consent-table-wrapper"}>
        <table className={"consent-processing-table consent-processor-table"}>
          <caption>{"OpenAI API 외부 처리자와 처리 가능 국가"}</caption>
          <thead>
            <tr>
              <th scope={"col"}>{"역할"}</th>
              <th scope={"col"}>{"처리자"}</th>
              <th scope={"col"}>{"처리 가능 국가"}</th>
              <th scope={"col"}>{"목적·적용 조건"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope={"row"}>{"직접 이전받는 자"}</th>
              <td data-label={"처리자"}>{"OpenAI OpCo, LLC"}</td>
              <td data-label={"처리 가능 국가"}>{"미국"}</td>
              <td data-label={"목적·적용 조건"}>{"이용자가 요청한 AI 타로·사주 리딩 생성"}</td>
            </tr>
            <tr>
              <th scope={"rowgroup"} rowSpan={4}>{"OpenAI 계열사"}</th>
              <td data-label={"처리자"}>{"OpenAI, LLC"}</td>
              <td data-label={"처리 가능 국가"}>{"미국"}</td>
              <td data-label={"목적·적용 조건"}>{"기술·운영 지원"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"OpenAI 계열사"}</th>
              <td data-label={"처리자"}>{"OpenAI Ireland Ltd."}</td>
              <td data-label={"처리 가능 국가"}>{"아일랜드"}</td>
              <td data-label={"목적·적용 조건"}>{"기술·운영 지원"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"OpenAI 계열사"}</th>
              <td data-label={"처리자"}>{"OpenAI UK Ltd."}</td>
              <td data-label={"처리 가능 국가"}>{"영국"}</td>
              <td data-label={"목적·적용 조건"}>{"기술·운영 지원"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"OpenAI 계열사"}</th>
              <td data-label={"처리자"}>{"OpenAI Japan Ltd."}</td>
              <td data-label={"처리 가능 국가"}>{"일본"}</td>
              <td data-label={"목적·적용 조건"}>{"기술·운영 지원"}</td>
            </tr>
            <tr>
              <th scope={"rowgroup"} rowSpan={6}>{"API 클라우드 인프라"}</th>
              <td data-label={"처리자"}>{"Microsoft Corporation"}</td>
              <td data-label={"처리 가능 국가"}>{"호주, 브라질, 캐나다, 프랑스, 독일, 인도, 인도네시아, 아일랜드, 이탈리아, 일본, 멕시코, 네덜란드, 노르웨이, 폴란드, 싱가포르, 남아프리카공화국, 대한민국, 스페인, 스웨덴, 스위스, 아랍에미리트, 영국, 미국"}</td>
              <td data-label={"목적·적용 조건"}>{"클라우드 인프라"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"API 클라우드 인프라"}</th>
              <td data-label={"처리자"}>{"CoreWeave, Inc."}</td>
              <td data-label={"처리 가능 국가"}>{"노르웨이, 스페인, 스웨덴, 영국, 미국"}</td>
              <td data-label={"목적·적용 조건"}>{"클라우드 인프라"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"API 클라우드 인프라"}</th>
              <td data-label={"처리자"}>{"Oracle Cloud Infrastructure"}</td>
              <td data-label={"처리 가능 국가"}>{"브라질, 일본, 말레이시아, 네덜란드, 영국, 미국"}</td>
              <td data-label={"목적·적용 조건"}>{"클라우드 인프라"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"API 클라우드 인프라"}</th>
              <td data-label={"처리자"}>{"Google Cloud Platform"}</td>
              <td data-label={"처리 가능 국가"}>{"핀란드, 일본, 네덜란드, 노르웨이, 영국, 미국"}</td>
              <td data-label={"목적·적용 조건"}>{"클라우드 인프라"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"API 클라우드 인프라"}</th>
              <td data-label={"처리자"}>{"Amazon Web Services, Inc."}</td>
              <td data-label={"처리 가능 국가"}>{"미국"}</td>
              <td data-label={"목적·적용 조건"}>{"클라우드 인프라"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"API 클라우드 인프라"}</th>
              <td data-label={"처리자"}>{"Cerebras"}</td>
              <td data-label={"처리 가능 국가"}>{"미국, 캐나다"}</td>
              <td data-label={"목적·적용 조건"}>{"클라우드 인프라"}</td>
            </tr>
            <tr>
              <th scope={"rowgroup"} rowSpan={2}>{"ZDR 미적용 시 데이터·인프라 처리"}</th>
              <td data-label={"처리자"}>{"Snowflake, Inc."}</td>
              <td data-label={"처리 가능 국가"}>{"미국"}</td>
              <td data-label={"목적·적용 조건"}>{"데이터 웨어하우징"}{" · Zero Data Retention을 사용하지 않는 API 요청에 적용될 수 있음"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"ZDR 미적용 시 데이터·인프라 처리"}</th>
              <td data-label={"처리자"}>{"Confluent"}</td>
              <td data-label={"처리 가능 국가"}>{"미국"}</td>
              <td data-label={"목적·적용 조건"}>{"인프라 관리"}{" · Zero Data Retention을 사용하지 않는 API 요청에 적용될 수 있음"}</td>
            </tr>
            <tr>
              <th scope={"rowgroup"} rowSpan={7}>{"조건부 콘텐츠 검토·고객지원"}</th>
              <td data-label={"처리자"}>{"TaskUs, LLC"}</td>
              <td data-label={"처리 가능 국가"}>{"필리핀"}</td>
              <td data-label={"목적·적용 조건"}>{"고객지원 및 콘텐츠 검토"}{" · 지원 요청 또는 관련 콘텐츠가 안전 검토 대상으로 분류된 경우"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"조건부 콘텐츠 검토·고객지원"}</th>
              <td data-label={"처리자"}>{"Intercom, Inc."}</td>
              <td data-label={"처리 가능 국가"}>{"미국"}</td>
              <td data-label={"목적·적용 조건"}>{"고객지원"}{" · 고객지원 요청에서 해당 내용을 공유한 경우"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"조건부 콘텐츠 검토·고객지원"}</th>
              <td data-label={"처리자"}>{"Salesforce"}</td>
              <td data-label={"처리 가능 국가"}>{"호주, 브라질, 캐나다, 프랑스, 독일, 인도, 인도네시아, 아일랜드, 이탈리아, 일본, 싱가포르, 남아프리카공화국, 대한민국, 스웨덴, 스위스, 네덜란드, 아랍에미리트, 영국, 미국"}</td>
              <td data-label={"목적·적용 조건"}>{"고객지원"}{" · 고객지원 요청에서 해당 내용을 공유한 경우"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"조건부 콘텐츠 검토·고객지원"}</th>
              <td data-label={"처리자"}>{"Pylon Labs"}</td>
              <td data-label={"처리 가능 국가"}>{"미국"}</td>
              <td data-label={"목적·적용 조건"}>{"고객지원"}{" · 고객이 선택한 프리미엄 지원에만 적용"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"조건부 콘텐츠 검토·고객지원"}</th>
              <td data-label={"처리자"}>{"Accenture International Limited"}</td>
              <td data-label={"처리 가능 국가"}>{"미국, 캐나다, 필리핀"}</td>
              <td data-label={"목적·적용 조건"}>{"고객지원 및 콘텐츠 검토"}{" · 지원 요청 또는 관련 콘텐츠가 안전 검토 대상으로 분류된 경우"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"조건부 콘텐츠 검토·고객지원"}</th>
              <td data-label={"처리자"}>{"Cinder Technologies, Inc."}</td>
              <td data-label={"처리 가능 국가"}>{"미국"}</td>
              <td data-label={"목적·적용 조건"}>{"콘텐츠 검토 플랫폼"}{" · ZDR을 사용하지 않고 관련 콘텐츠가 안전 검토 대상으로 분류된 경우"}</td>
            </tr>
            <tr>
              <th aria-hidden={"true"} className={"consent-rowgroup-repeat"}>{"조건부 콘텐츠 검토·고객지원"}</th>
              <td data-label={"처리자"}>{"Okta, Inc."}</td>
              <td data-label={"처리 가능 국가"}>{"미국"}</td>
              <td data-label={"목적·적용 조건"}>{"OpenAI 사용자 인증 서비스"}{" · OpenAI의 API 서비스 운영에 필요한 인증 처리에 적용"}</td>
            </tr>
            <tr>
              <th scope={"row"}>{"동적 네트워크 처리"}</th>
              <td data-label={"처리자"}>{"Cloudflare, Ltd."}</td>
              <td data-label={"처리 가능 국가"}>{"최종 사용자와 가장 가까운 데이터센터 소재국"}</td>
              <td data-label={"목적·적용 조건"}>{"API 네트워크 전송과 콘텐츠 전송 네트워크"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>{"위 표의 정적 처리 국가 수는 국내 위치를 포함해 "}{"26"}{"개입니다. 모든 처리자가 모든 요청을 처리하는 것은 아닙니다. 고객지원 업체는 지원 요청에서 내용을 공유한 경우, 콘텐츠 검토 업체는 관련 콘텐츠가 안전 검토 대상으로 분류된 경우 등에 한해 적용될 수 있습니다. "}{"Cloudflare, Ltd."}{"는 이용자와 가장 가까운 데이터센터를 사용할 수 있어 Global 경로의 전체 국가를 폐쇄 목록으로 확정할 수 없습니다."}</p>
      <p>{"OpenAI 원문 갱신일 "}{"2026-07-09"}{" · 명로 최종 확인일 "}{"2026-09-25"}{". 최신 처리자와 소재지는 "}{" "}<a href={"https://openai.com/policies/sub-processor-list/"} rel={"noreferrer"} target={"_blank"}>{"OpenAI 하위처리자 목록"}</a>{"에서 확인할 수 있습니다."}</p>
      <h2>{"이전 시기와 방법"}</h2>
      <p>{"이용자가 AI 리딩 생성을 요청할 때 암호화된 통신망을 통해 API 방식으로 이전됩니다."}</p>
      <h2>{"이전받는 자와 연락처"}</h2>
      <dl>
        <div>
          <dt>{"법인명"}</dt>
          <dd>{"OpenAI OpCo, LLC"}</dd>
        </div>
        <div>
          <dt>{"주소"}</dt>
          <dd>{"1455 3rd Street, San Francisco, California 94158, United States"}</dd>
        </div>
        <div>
          <dt>{"개인정보 문의"}</dt>
          <dd>{"privacy@openai.com"}</dd>
        </div>
      </dl>
      <h2>{"이전 목적"}</h2>
      <p>{"입력 내용과 계산 정보를 바탕으로 AI 타로·사주 리딩 콘텐츠를 생성하기 위해 처리합니다."}</p>
      <h2>{"보유·이용 기간"}</h2>
      <p>{"명로는 Chat Completions API 요청에 store=false를 설정해 OpenAI 응답 저장 기능을 비활성화합니다. 다만 오남용 감시 로그에 입력과 출력이 포함되어 최대 30일 보관될 수 있고, 적용되는 프롬프트 캐시는 최대 24시간 보관될 수 있습니다. store=false는 이러한 오남용 감시 로그와 프롬프트 캐시를 제거하지 않습니다. 법적 의무가 있거나 서비스 또는 제3자를 위해로부터 보호하기 위해 합리적으로 필요한 경우 더 오래 보관될 수 있으며, OpenAI는 API 입력을 명시적 선택 없이 모델 학습에 사용하지 않습니다."}</p>
      <h2>{"동의 거부와 철회"}</h2>
      <p>{"동의를 거부하거나 계정 설정에서 철회할 수 있습니다. 이 경우 신규 AI 타로·사주 리딩은 생성할 수 없지만, 무료 오늘의 운세와 기존 기록의 열람·삭제는 계속 이용할 수 있습니다."}</p>
      <h2>{"개인정보 파기 절차와 방법"}</h2>
      <p>{"보유기간이 끝나거나 처리 목적이 달성된 개인정보는 지체 없이 파기 대상으로 확정합니다. 이용자가 개별 리딩이나 계정을 삭제하면 운영 데이터베이스의 관련 레코드를 복구 유예 없이 영구 삭제하고, 계정 삭제 시 Redis 세션과 현재 브라우저의 해당 계정 오늘의 카드 값도 삭제합니다. 질문·선택지·관심 분야와 원본 출생정보는 요청 처리가 끝나면 별도로 보유하지 않습니다."}</p>
      <p>{"전자적 기록은 해당 저장소의 삭제 기능으로 복구 대상에서 제거합니다. 재해복구용 자동 백업은 최대 7일, 운영 로그는 명로의 운영 조회·이용 기준 최대 30일이 지나면 각 인프라의 보유 정책에 따라 만료·삭제됩니다. 외부 처리자의 자체 보유분은 위 수탁·국외이전 항목에 적힌 기준을 따릅니다."}</p>
      <h2>{"이용자 권리와 이의제기"}</h2>
      <p>{"이용자는 계정 설정에서 저장한 리딩의 삭제, 계정 삭제와 AI 국외이전 동의 철회를 직접 할 수 있습니다. 개인정보의 열람·정정·삭제·처리정지, 동의 철회와 처리 결과에 대한 이의제기는 "}<a href={"mailto:privacy@myeongro.com"}>{"privacy@myeongro.com"}</a>{"로 요청할 수 있습니다. 이 주소로 보낸 메일은 Google Workspace에서 직접 수신·저장·회신하며, 세부 내용은 위 문의 이메일(일반 문의·개인정보 권리행사) 국외 처리 항목을 따릅니다. 명로는 본인 여부를 확인한 뒤 관련 법령에 따라 처리하고, 요청을 전부 또는 일부 받아들이기 어려운 경우에는 그 사유와 이의제기 방법을 안내합니다."}</p>
      <p>{"개인정보 침해에 관한 별도 상담이나 분쟁조정이 필요한 경우 "}{" "}<a href={"https://www.kopico.go.kr"} rel={"noreferrer"} target={"_blank"}>{"개인정보분쟁조정위원회"}</a>{" "}{"또는"}{" "}<a href={"https://privacy.kisa.or.kr"} rel={"noreferrer"} target={"_blank"}>{"개인정보침해 신고센터"}</a>{"를 이용할 수 있습니다."}</p>
      <h2>{"쿠키"}</h2>
      <p>{"명로는 로그인·가입 상태를 유지하기 위해 "}<code>{"MYEONGRO_SESSION"}</code>{" 쿠키를 자동으로 생성합니다. 이 쿠키에는 계정정보 자체가 아니라 서버의 세션을 찾기 위한 임의 식별값만 들어가며, 세션은 30분 동안 사용하지 않으면 만료됩니다. 운영 환경의 쿠키에는 HttpOnly, Secure와 SameSite=Lax 보호 설정을 적용합니다."}</p>
      <p>{"브라우저 설정에서 쿠키 저장을 거부하거나 기존 쿠키를 삭제할 수 있습니다. 다만 이 경우 로그인, 가입, AI 리딩 생성과 저장 기록 조회 등 인증이 필요한 기능을 이용할 수 없습니다."}</p>
      <p>{"명로는 방문 통계를 위해 Google Analytics 쿠키("}<code>{"_ga"}</code>{" 등)를 사용합니다. 이 쿠키는 브라우저를 구분하는 임의 식별값만 담고, 마지막 방문부터 최대 2년간 남습니다. 이 쿠키를 차단하거나 삭제해도 명로의 모든 기능을 그대로 이용할 수 있으며, 세부 내용과 거부 방법은 위 Google Analytics 방문 통계의 국외 처리 항목을 따릅니다. 명로는 광고 쿠키를 사용하지 않으며, 무료 오늘의 카드 값은 쿠키가 아닌 현재 브라우저 저장소에만 보관합니다. 무료 만세력에서 AI 사주로 넘어갈 때의 입력값은 현재 탭의 저장소에 잠시 보관했다가 로그인과 AI 사주 이용 동의를 마치면 삭제합니다."}</p>
      <h2>{"개인정보 보호책임자와 문의처"}</h2>
      <dl>
        <div>
          <dt>{"개인정보 보호책임자"}</dt>
          <dd>{"백민하"}</dd>
        </div>
        <div>
          <dt>{"일반 문의"}</dt>
          <dd><a href={"mailto:contact@myeongro.com"}>{"contact@myeongro.com"}</a></dd>
        </div>
        <div>
          <dt>{"개인정보 권리행사"}</dt>
          <dd><a href={"mailto:privacy@myeongro.com"}>{"privacy@myeongro.com"}</a></dd>
        </div>
      </dl>
      <h2>{"안전성 확보 조치"}</h2>
      <p>{"질문·선택지 원문은 명로 데이터베이스와 운영 로그에 남기지 않고, 인증 비밀 값은 서버 환경에서 관리합니다. 질문 입력 전 일부 직접 식별정보 형식을 자동 검사하지만 모든 개인정보나 민감한 내용을 탐지한다고 보장하지 않습니다."}</p>
    </div>
  );
}
