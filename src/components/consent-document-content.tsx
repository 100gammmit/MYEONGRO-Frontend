import {
  AI_OVERSEAS_TRANSFER_DOCUMENT_VERSION,
  AWS_MAC_TRANSITION_DISCLOSURE,
  AWS_PRIVACY_EFFECTIVE_DATE,
  AWS_PROCESSING_DISCLOSURE,
  GOOGLE_ANALYTICS_DISCLOSURE,
  MAC_PRIVACY_RELEASE,
  OPENAI_DOMESTIC_PROCESSING_COUNTRIES,
  OPENAI_OVERSEAS_PROCESSING_COUNTRIES,
  OPENAI_PUBLISHED_PROCESSING_COUNTRIES,
  OPENAI_TRANSFER_SNAPSHOT,
  PRIVACY_INQUIRY_EMAIL_PROCESSING,
  TERMS_DOCUMENT_VERSION,
  type ConsentDocumentType as RequiredConsentDocumentType,
} from "@/domain/consent/documents";
import { LEGAL_METADATA } from "@/domain/consent/legal-metadata";
import type { MacPrivacyRelease } from "@/domain/consent/mac-privacy-release";

export type ConsentDocumentType = RequiredConsentDocumentType | "privacy";

export function ConsentDocumentContent({
  documentType,
  headingLevel = "h2",
}: {
  documentType: ConsentDocumentType;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  if (documentType === "terms") {
    return (
      <div className="consent-document-content">
        <DocumentMeta version={TERMS_DOCUMENT_VERSION} />
        <Heading>목적과 운영자</Heading>
        <p>이 약관은 {LEGAL_METADATA.operatorName}(이하 &quot;운영자&quot;)가 제공하는 명로 서비스의 이용 조건과 운영자 및 이용자의 권리·의무를 정합니다. 명로는 생성형 AI를 활용한 타로·사주 리딩, 저장 기록 관리와 AI를 사용하지 않는 무료 오늘의 카드를 제공합니다.</p>
        <p>이 약관에서 &quot;서비스&quot;는 명로가 제공하는 기능 전체를, &quot;회원&quot;은 소셜 로그인 후 가입을 완료한 이용자를, &quot;AI 리딩&quot;은 생성형 AI로 만든 타로·사주 리딩 텍스트를 뜻합니다.</p>
        <Heading>가입과 계정</Heading>
        <p>회원 가입과 AI 리딩은 만 19세 이상만 이용할 수 있습니다. 이용자는 자신이 적법하게 사용할 수 있는 소셜 계정으로 로그인하고 계정 접근수단을 안전하게 관리해야 합니다. 명로는 연령 확인을 위해 생년월일이나 신분증 정보를 수집하지 않습니다.</p>
        <Heading>생성형 AI 사용과 결과의 한계</Heading>
        <p>타로·사주 입력 단계와 결과 화면에는 OpenAI의 생성형 AI가 사용된다는 사실을 표시합니다. AI 리딩은 자기 성찰과 오락을 위한 참고 정보이며 사실, 미래, 정확성 또는 특정 결과를 보장하지 않고 의료·법률·금융 등 전문가의 판단을 대신하지 않습니다.</p>
        <Heading>무료 크레딧</Heading>
        <p>AI 리딩 생성에는 화면에 안내된 크레딧이 사용됩니다. 무료 크레딧은 한국시간을 기준으로 매일 초기화되는 무상 혜택으로, 현금 가치가 없고 환급·양도·이월할 수 없습니다.</p>
        <p>리딩별 사용 크레딧이나 무료 지급량을 변경할 때에는 원칙적으로 7일 전에 서비스 화면으로 알립니다. 이용자에게 불리한 변경은 30일 전에 알리며, 법령·보안 사고 등 긴급한 사유가 있으면 가능한 범위에서 신속히 사후 안내할 수 있습니다.</p>
        <Heading>이용자 입력과 AI 생성 결과</Heading>
        <p>이용자는 자신이 입력한 질문과 선택지 등 입력 내용에 관한 권리를 유지하며, 운영자에게 서비스 제공에 필요한 범위의 처리 권한을 부여합니다. 타인의 개인정보나 권리를 침해하는 내용을 입력해서는 안 됩니다.</p>
        <p>이용자는 적법한 범위에서 자신에게 제공된 AI 생성 리딩 텍스트를 저장·공유하거나 상업적으로 이용할 수 있습니다. 다만 운영자는 결과의 독점성·정확성·제3자 권리 비침해를 보장하지 않습니다. 카드 이미지, UI, 상표와 운영자가 제작한 고정 콘텐츠의 권리는 AI 생성 리딩 텍스트와 별개이며 별도 허락 없이 이용할 수 없습니다.</p>
        <Heading>금지행위와 임시 제한</Heading>
        <p>불법행위, 타인의 권리 침해, 타인 개인정보의 무단 입력, 자동화된 수단을 이용한 과도한 호출, 보안 우회, 역설계 또는 서비스 운영 방해 행위를 금지합니다. 위반이 의심되거나 보안 위험·과부하가 발생하면 필요한 범위에서 개별 요청 또는 서비스 접근을 임시 제한할 수 있습니다.</p>
        <Heading>서비스 변경·중단과 책임</Heading>
        <p>점검, 장애 또는 외부 AI 제공자의 사정으로 일부 기능이 일시 중단될 수 있습니다. 서비스 전체를 종료하는 경우 원칙적으로 30일 전에 서비스 화면으로 알리지만 법령, 보안 사고 또는 불가항력에 따른 긴급 조치는 예외로 합니다.</p>
        <p>운영자는 관련 법령이 허용하는 범위에서 책임을 부담합니다. 운영자의 고의·중과실로 인한 손해와 법령상 배제하거나 제한할 수 없는 소비자 권리 및 책임은 이 약관으로 면제되지 않습니다.</p>
        <Heading>계약 종료와 데이터 삭제</Heading>
        <p>이용자가 계정을 삭제하면 이용계약이 종료되고, 저장된 계정·리딩 정보는 개인정보 처리방침의 삭제 기준에 따라 처리됩니다. 개별 리딩도 이용자가 직접 삭제할 수 있습니다.</p>
        <Heading>약관 변경과 재동의</Heading>
        <p>경미한 문구 정리는 문서 버전을 올리지 않을 수 있습니다. 이용자의 권리·의무가 실질적으로 변경되면 버전을 올리고 일반 변경은 7일 전, 이용자에게 불리한 변경은 30일 전에 서비스 화면으로 알리며, 다음 AI 리딩 생성 전에 새 약관 동의를 받습니다. 새 약관에 동의하지 않아도 로그인, 기존 기록 열람·삭제와 계정 삭제는 이용할 수 있습니다.</p>
        <Heading>준거법과 분쟁</Heading>
        <p>이 약관은 대한민국 법률을 따릅니다. 분쟁이 발생하면 당사자는 성실히 협의하고, 해결되지 않는 경우 민사소송법상 관할법원에 소를 제기할 수 있습니다.</p>
      </div>
    );
  }

  if (documentType === "ai-overseas-transfer") {
    return (
      <div className="consent-document-content">
        <DocumentMeta version={AI_OVERSEAS_TRANSFER_DOCUMENT_VERSION} />
        <p>
          {LEGAL_METADATA.operatorName}은 AI 리딩 생성을 위해 아래 정보를 국외에 이전하여
          처리합니다. 내용을 확인한 뒤 동의 여부를 선택할 수 있습니다.
        </p>
        <AiOverseasTransferDetails headingLevel={headingLevel} />
      </div>
    );
  }

  return <PrivacyDocument headingLevel={headingLevel} />;
}

export function PrivacyDocument({
  headingLevel = "h2",
  macRelease = MAC_PRIVACY_RELEASE,
}: {
  headingLevel?: "h2" | "h3";
  macRelease?: MacPrivacyRelease | null;
}) {
  const Heading = headingLevel;
  const awsDisclosure = macRelease ? AWS_MAC_TRANSITION_DISCLOSURE : AWS_PROCESSING_DISCLOSURE;
  const effectiveDate = macRelease?.effectiveDate ?? AWS_PRIVACY_EFFECTIVE_DATE;

  return (
    <div className="consent-document-content">
      <DocumentMeta version={effectiveDate} effectiveDate={effectiveDate} />
      <p>서비스 &quot;명로&quot;를 운영하는 {LEGAL_METADATA.operatorName}은 서비스 제공을 위해 필요한 범위에서 개인정보를 처리합니다.</p>
      {macRelease ? (
        <>
          <Heading>API 요청 처리 변경 사항</Heading>
          <dl>
            <div><dt>변경 전</dt><dd>웹 화면과 API 백엔드를 AWS에서 운영했습니다. Cloudflare는 API 요청 중계에 사용하지 않았습니다.</dd></div>
            <div><dt>변경 후</dt><dd>웹 화면은 AWS에서 계속 제공합니다. API 요청은 Cloudflare를 거쳐 명로가 직접 운영하는 국내 서버로 전달됩니다. 문의 메일과 OpenAI의 AI 리딩 처리 경로는 바뀌지 않습니다.</dd></div>
            <div><dt>적용 시점</dt><dd>이 처리방침의 시행일은 <time dateTime={effectiveDate}>{effectiveDate}</time>입니다. Cloudflare는 시행일이 도래한 뒤 운영 API 주소를 새 경로에 처음 연결하는 때부터 요청을 받습니다. 점검 중에는 일부 API 기능 이용이 일시 제한될 수 있습니다. 명로는 점검이 끝난 뒤 새 서버에서 해당 기능을 엽니다.</dd></div>
          </dl>
        </>
      ) : null}
      <Heading>개인정보 처리 항목과 보유기간</Heading>
      <div className="consent-table-wrapper">
        <table className="consent-processing-table">
          <caption className="sr-only">명로 개인정보 처리 항목과 보유기간</caption>
          <thead>
            <tr>
              <th scope="col">처리 목적</th>
              <th scope="col">처리 항목</th>
              <th scope="col">처리 근거</th>
              <th scope="col">보유기간·삭제 기준</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">소셜 로그인과 계정 식별</th>
              <td data-label="처리 항목">명로 사용자 식별자, OAuth 제공자와 제공자 사용자 식별자, 계정 생성·변경 시각</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제</td>
            </tr>
            <tr>
              <th scope="row">리딩 크레딧과 서비스 상태 관리</th>
              <td data-label="처리 항목">무료·유료 크레딧 잔액, 무료 크레딧 기준일, 리딩 생성 상태와 사용 크레딧</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제</td>
            </tr>
            <tr>
              <th scope="row">만 19세 이상 이용자격 확인</th>
              <td data-label="처리 항목">만 19세 이상 확인 여부, 정책 버전, 확인 시각·방법, 가입 시도 세대 식별자</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제. 생년월일과 신분증 정보는 수집하지 않음</td>
            </tr>
            <tr>
              <th scope="row">약관과 AI 국외이전 동의 이력 관리</th>
              <td data-label="처리 항목">문서 종류·버전, 동의 또는 철회 동작, 발생 시각·방법</td>
              <td data-label="처리 근거">이용자 동의 이행과 철회 상태 관리</td>
              <td data-label="보유기간·삭제 기준">계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제</td>
            </tr>
            <tr>
              <th scope="row">타로 리딩 생성·저장·조회</th>
              <td data-label="처리 항목">리딩·요청 식별자, 리딩 종류·스프레드·버전, 카드 식별자·위치·방향, 원문 미포함 입력 식별값, 제목·결과·상태·오류 코드·크레딧 비용, 모델·프롬프트 등 생성 정보</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">개별 리딩 삭제 또는 계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제</td>
            </tr>
            <tr>
              <th scope="row">사주 리딩 생성·저장·조회</th>
              <td data-label="처리 항목">대상 연도, 확정 기둥·일간·오행·십성·합충·대운·세운·불확실성 등 최소 계산정보, 계산 기준(하루 경계·균시차·좌표 단위), HMAC 방식 원문 미포함 입력 식별값, 리딩 결과·상태·생성 정보</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">개별 리딩 삭제 또는 계정 삭제 시 명로 운영 데이터베이스에서 즉시 삭제</td>
            </tr>
            <tr>
              <th scope="row">AI 리딩 요청 처리</th>
              <td data-label="처리 항목">이용자가 작성한 질문·선택지·관심 분야</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">요청 처리 완료 시 명로 서버에서 폐기. 명로 데이터베이스와 운영 로그에는 저장하지 않음. OpenAI의 보유기간은 아래 OpenAI AI 리딩 국외이전 항목을 따름</td>
            </tr>
            <tr>
              <th scope="row">사주 계산</th>
              <td data-label="처리 항목">양력 생년월일, 출생시각 또는 출생시각 정확도, 출생 시·도와 출생 시·군·구(선택), 대운 계산 기준(성별), 계산 방식 설정(하루 경계·균시차)</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">사주 계산 요청 처리 완료 시 폐기. 명로 데이터베이스에 저장하지 않고 OpenAI에도 전송하지 않음</td>
            </tr>
            <tr>
              <th scope="row">무료 만세력 계산(비회원 포함)</th>
              <td data-label="처리 항목">양력 생년월일, 출생시각 또는 출생시각 정확도, 출생 시·도와 출생 시·군·구(선택), 대운 계산 기준(성별), 계산 방식 설정(하루 경계·균시차), 계산할 월운 연도</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">계산 요청 처리 완료 시 폐기. 계정과 연결하지 않으며 명로 데이터베이스와 운영 로그에 저장하지 않고 OpenAI에도 전송하지 않음</td>
            </tr>
            <tr>
              <th scope="row">만세력 입력을 AI 사주로 이어가기</th>
              <td data-label="처리 항목">무료 만세력에 입력한 생년월일·출생시각 정확도와 시각·출생 시·도와 시·군·구·대운 계산 기준·계산 방식 설정, 보관 시각</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">명로 서버에는 보내지 않고 현재 브라우저 탭에만 보관. 로그인과 AI 사주 이용 동의를 마치면 삭제하며, 30분이 지난 값은 쓰지 않고 삭제. 탭을 닫으면 브라우저가 삭제</td>
            </tr>
            <tr>
              <th scope="row">로그인과 가입 대기 세션</th>
              <td data-label="처리 항목">로그인 세션의 명로 사용자 식별자와 권한, 가입 대기 중 OAuth 제공자·제공자 사용자 식별자·access token·가입 시도 식별자</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">30분 미사용 시 만료. 로그아웃·가입 완료·취소·계정 삭제 또는 비영속 Redis 재시작 시 삭제</td>
            </tr>
            <tr>
              <th scope="row">무료 오늘의 운세 이어보기</th>
              <td data-label="처리 항목">한국 날짜, SHA-256 계정 범위값 또는 비회원 구분, 뽑기 식별자, 카드·콘텐츠 식별자와 버전</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">명로 서버에는 저장하지 않고 현재 브라우저에만 저장. 날짜가 지난 뒤 다음 페이지 방문 시 삭제하며, 계정 삭제 성공 시 현재 브라우저의 해당 계정 값 삭제</td>
            </tr>
            <tr>
              <th scope="row">일반 문의와 개인정보 권리행사 처리</th>
              <td data-label="처리 항목">{PRIVACY_INQUIRY_EMAIL_PROCESSING.items}</td>
              <td data-label="처리 근거"><ContractPerformanceBasis /></td>
              <td data-label="보유기간·삭제 기준">{PRIVACY_INQUIRY_EMAIL_PROCESSING.operatorRetention}. 외부 사업자의 삭제 절차는 아래 문의 이메일(일반 문의·개인정보 권리행사) 국외 처리 항목을 따름</td>
            </tr>
            <tr>
              <th scope="row">서비스 보안과 오류·장애 대응</th>
              <td data-label="처리 항목">
                {macRelease
                  ? "명로는 서버 로그에 이벤트 시각·로그 수준·기록 모듈 이름·일일 AI 사용률 경보 수치·중계 오류 상태 등 최소 진단 정보만 기록. 기존 AWS 기록에는 장애 대응용 리딩 식별자 등 당시 진단정보가 포함될 수 있음"
                  : "오류가 발생한 경우의 리딩 식별자, 모델·리딩 종류·종료 사유·응답 크기·토큰 사용량 등 진단정보"}
              </td>
              <td data-label="처리 근거">개인정보 보호법 제15조 제1항 제6호에 따른 서비스의 안정적 운영과 정당한 이익</td>
              <td data-label="보유기간·삭제 기준">
                {macRelease ? "명로가 직접 관리하는 서버 로그는 기록 시각부터 최대 7일 동안 운영 조회·이용하며 만료 파일은 정리. 기존 AWS CloudWatch 기록과 Cloudflare 보유분은 별도 기준 적용" : "명로는 로그 event 시각부터 최대 30일 동안만 운영 조회·이용. 30일 경과 시 CloudWatch 보유 정책에 따라 만료·삭제 대상으로 표시되며, 공급자 시스템의 물리적 삭제는 통상 추가 72시간 이내에 처리되나 드물게 더 오래 걸릴 수 있음"}
              </td>
            </tr>
            <tr>
              <th scope="row">로그인과 무료 만세력 요청 남용 방지</th>
              <td data-label="처리 항목">접속 IP 주소를 비밀키로 변환한 해시값과 요청 횟수. IP 주소 자체는 저장하지 않음</td>
              <td data-label="처리 근거">개인정보 보호법 제15조 제1항 제6호에 따른 서비스의 안정적 운영과 정당한 이익</td>
              <td data-label="보유기간·삭제 기준">1분 후 자동 삭제. 비영속 Redis 재시작 시 삭제</td>
            </tr>
            <tr>
              <th scope="row">방문 통계 분석(Google Analytics)</th>
              <td data-label="처리 항목">{GOOGLE_ANALYTICS_DISCLOSURE.items}. {GOOGLE_ANALYTICS_DISCLOSURE.excluded}</td>
              <td data-label="처리 근거">개인정보 보호법 제15조 제1항 제6호에 따른 서비스 이용 통계 분석과 개선의 정당한 이익</td>
              <td data-label="보유기간·삭제 기준">{GOOGLE_ANALYTICS_DISCLOSURE.retention}</td>
            </tr>
            <tr>
              <th scope="row">OpenAI를 통한 AI 리딩 생성</th>
              <td data-label="처리 항목">질문·선택지·관심 분야, 카드 선택정보, 최소 사주 계산정보</td>
              <td data-label="처리 근거"><OverseasTransferConsentBasis /></td>
              <td data-label="보유기간·삭제 기준">오남용 감시 로그 최대 30일, 적용되는 프롬프트 캐시 최대 24시간. 법적 의무가 있거나 서비스 또는 제3자를 위해로부터 보호하기 위해 합리적으로 필요한 경우 더 오래 보관될 수 있음</td>
            </tr>
          </tbody>
        </table>
      </div>
      {macRelease
        ? <p>운영 데이터베이스에서 삭제한 정보는 서비스에서 개별 복구할 수 없습니다. 명로가 직접 운영하는 데이터베이스에는 정기 백업을 만들지 않습니다. 전환기에 기존 AWS 재해복구용 자동 백업에는 해당 AWS 백업 정책에 따라 최대 7일간 잔존할 수 있습니다.</p>
        : <p>운영 데이터베이스에서는 즉시 삭제되며 서비스에서 개별 복구할 수 없습니다. 재해복구용 자동 백업에는 최대 7일간 잔존할 수 있고, 해당 기간이 지나면 자동 삭제됩니다.</p>}
      <p>원본 출생정보는 사주 계산과 AI에 전달할 최소 계산정보 생성 과정에서만 일시적으로 처리합니다. 무료 만세력 계산도 같은 방식으로 요청 처리 중에만 사용하고 계정과 연결하지 않습니다. 질문·선택지·관심 분야와 원본 출생정보는 명로 데이터베이스와 운영 로그에 남기지 않습니다.</p>
      <Heading>개인정보 처리업무 위탁</Heading>
      <p>명로는 서비스 제공에 필요한 다음 업무를 외부 사업자에게 위탁합니다. 수탁자가 업무에 필요한 범위를 넘어 개인정보를 처리하지 않도록 계약과 서비스 설정을 통해 관리합니다.</p>
      <div className="consent-table-wrapper">
        <table className="consent-processing-table">
          <caption>명로가 직접 이용하는 개인정보 처리 수탁자</caption>
          <thead>
            <tr>
              <th scope="col">수탁자</th>
              <th scope="col">위탁업무</th>
              <th scope="col">보유·이용기간</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{awsDisclosure.processor.name}</th>
              <td data-label="위탁업무">{awsDisclosure.outsourcedTasks}</td>
              <td data-label="보유·이용기간">{macRelease ? awsDisclosure.retention : "요청 중계 정보는 요청 처리에 필요한 동안, 저장 정보는 위 처리 항목별 보유기간 동안"}</td>
            </tr>
            {macRelease ? (
              <tr>
                <th scope="row">{macRelease.cloudflare.recipient}</th>
                <td data-label="위탁업무">운영 API 주소 연결 시점부터 명로 API 요청·응답을 안전하게 중계</td>
                <td data-label="보유·이용기간">{macRelease.cloudflare.retention}</td>
              </tr>
            ) : null}
            <tr>
              <th scope="row">{OPENAI_TRANSFER_SNAPSHOT.directRecipient.name}</th>
              <td data-label="위탁업무">이용자가 요청한 AI 타로·사주 리딩 생성</td>
              <td data-label="보유·이용기간">아래 OpenAI 국외이전 세부 내용의 보유·이용 기간에 따름</td>
            </tr>
            <tr>
              <th scope="row">{PRIVACY_INQUIRY_EMAIL_PROCESSING.processors.google.name}</th>
              <td data-label="위탁업무">{PRIVACY_INQUIRY_EMAIL_PROCESSING.processors.google.purpose}</td>
              <td data-label="보유·이용기간">아래 문의 이메일(일반 문의·개인정보 권리행사) 국외 처리 항목의 명로 보유기간과 Google 복구·삭제 기준에 따름</td>
            </tr>
            <tr>
              <th scope="row">{GOOGLE_ANALYTICS_DISCLOSURE.processor.name}</th>
              <td data-label="위탁업무">{GOOGLE_ANALYTICS_DISCLOSURE.purpose}(Google Analytics)</td>
              <td data-label="보유·이용기간">아래 Google Analytics 방문 통계의 국외 처리 항목의 보유·이용 기간에 따름</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        AWS와 OpenAI의 서비스 제공에는 각 사업자가 공개한 계열사·하위처리자가 참여할 수 있습니다. AWS의 현재 하위처리자는 {" "}
        <a href={AWS_PROCESSING_DISCLOSURE.sourceUrls.subprocessors} rel="noreferrer" target="_blank">
          AWS 하위처리자 목록
        </a>
        에서 확인할 수 있고, OpenAI의 처리자는 아래 표에서 확인할 수 있습니다.
      </p>
      <Heading>AWS 인프라의 국외 처리</Heading>
      {macRelease
        ? <p>이전 후에도 웹 화면의 호스팅·콘텐츠 전송과 프런트의 API 중계에는 AWS를 사용합니다. 기존 AWS 백엔드는 전환 완료 전까지 유지됩니다. 전환 후에도 기존 데이터베이스·백업·CloudWatch 기록은 폐기 또는 보유기간 만료와 삭제가 완료될 때까지 전환기 보유분으로 관리합니다.</p>
        : <p>명로의 주된 Front 서버·Backend·세션·데이터베이스·운영 로그 처리 및 저장 위치는 대한민국 서울 리전입니다. 다만 Front 콘텐츠 전송과 API 요청 중계 과정에서는 이용자 접속 위치에 따라 국외의 AWS CloudFront 엣지 로케이션과 AWS가 공개한 서비스 제공 계열사·하위처리자가 관여할 수 있습니다. 모든 이용자 요청이 국외에서 처리되는 것은 아닙니다.</p>}
      <dl>
        <div><dt>수탁자</dt><dd>{awsDisclosure.processor.name}</dd></div>
        <div><dt>주소</dt><dd>{awsDisclosure.processor.address}</dd></div>
        <div><dt>개인정보 문의</dt><dd>{awsDisclosure.processor.contact}</dd></div>
        <div><dt>주된 처리 위치</dt><dd>{awsDisclosure.primaryProcessingLocation}</dd></div>
        <div><dt>추가 처리 가능 위치</dt><dd>{awsDisclosure.dynamicProcessingLocation}</dd></div>
        <div><dt>처리 항목</dt><dd>{awsDisclosure.transferItems}</dd></div>
        <div><dt>시기·방법</dt><dd>{awsDisclosure.method}</dd></div>
        <div><dt>목적</dt><dd>{awsDisclosure.outsourcedTasks}</dd></div>
        <div><dt>보유·이용 기간</dt><dd>{awsDisclosure.retention}</dd></div>
        <div><dt>거부 방법·절차</dt><dd>{awsDisclosure.refusalMethod}</dd></div>
        <div><dt>거부 효과</dt><dd>{awsDisclosure.refusalEffect}</dd></div>
      </dl>
      <p>
        위 AWS 국외 처리는 서비스 계약의 이행을 위한 처리위탁·보관에 해당하며, 개인정보 보호법 제28조의8 제1항 제3호 가목에 따라 이 처리방침으로 공개합니다. CloudFront의 처리 국가는 이용자 접속 위치와 AWS 네트워크 운영에 따라 달라질 수 있으며, {" "}
        <a href={AWS_PROCESSING_DISCLOSURE.sourceUrls.edgeLocations} rel="noreferrer" target="_blank">
          AWS의 현재 엣지 로케이션 목록
        </a>
        에서 확인할 수 있습니다. AWS 정보 최종 확인일은 {AWS_PROCESSING_DISCLOSURE.verifiedAt}입니다.
      </p>
      {macRelease ? (
        <>
          <Heading>Cloudflare를 통한 API 요청 처리</Heading>
          <p>Cloudflare는 명로가 API 중계를 위해 직접 이용하는 수탁자입니다. 아래 OpenAI API 처리자 목록의 Cloudflare는 OpenAI가 이용하는 하위처리자로, 이 중계와 별개입니다.</p>
          <dl>
            <div><dt>이전받는 자와 연락처</dt><dd>{macRelease.cloudflare.recipient} · {macRelease.cloudflare.contact}</dd></div>
            <div><dt>처리 가능 국가</dt><dd>{macRelease.cloudflare.processingCountries}</dd></div>
            <div><dt>이전 시기·방법</dt><dd>운영 API 주소를 Cloudflare 터널에 처음 연결하는 때부터 브라우저 또는 프런트 서버의 API 요청과 응답을 암호화된 통신으로 중계합니다. 새 API 기능이 아직 개방되지 않은 점검 중에도 요청은 Cloudflare에 도달할 수 있습니다.</dd></div>
            <div><dt>처리 항목</dt><dd>접속 IP·요청 경로 등 통신 정보, 로그인 과정의 인증 응답과 세션 쿠키, API 요청·응답에 포함되는 계정·리딩 정보 및 요청 중 일시 처리되는 질문과 출생정보 등입니다. 모든 요청에 이 항목이 포함되는 것은 아닙니다.</dd></div>
            <div><dt>처리 목적·근거</dt><dd>명로 API의 요청·응답 중계와 연결 보호. {macRelease.cloudflare.transferBasis}</dd></div>
            <div><dt>보유·이용 기간</dt><dd>{macRelease.cloudflare.retention} 명로가 직접 관리하는 서버 로그의 7일 기준은 Cloudflare 자체 기록에 적용되지 않습니다.</dd></div>
            <div><dt>거부 방법·효과</dt><dd>API 기능 사용을 중단하여 이전을 거부할 수 있습니다. 이 경우 로그인·계정 기능·리딩 등 API가 필요한 기능은 이용할 수 없습니다. 개인정보 권리행사와 계정 삭제 요청은 <a href={`mailto:${LEGAL_METADATA.privacyEmail}`}>{LEGAL_METADATA.privacyEmail}</a>로 할 수 있습니다.</dd></div>
          </dl>
          <p>명로는 API 응답에 Cloudflare 캐시를 사용하지 않고, Cloudflare의 API 요청 로그 내보내기 기능도 사용하지 않습니다. 이는 Cloudflare 자체 기록이 남지 않는다는 뜻은 아닙니다.</p>
          <p><a href="https://developers.cloudflare.com/waf/analytics/security-analytics/#limits" rel="noreferrer" target="_blank">Cloudflare Free 플랜의 보안 분석 한도</a>에 따르면 지정된 보안 이벤트와 보안 분석 데이터는 최대 31일 이력을 제공합니다. 이는 전체 API 요청·응답 또는 그 밖의 기록에 적용되는 삭제 기한이 아닙니다. 처리 위치와 요청 메타데이터에 관한 설명은 <a href="https://www.cloudflare.com/trust-hub/south-korea-pipa/" rel="noreferrer" target="_blank">Cloudflare 한국 개인정보 보호법 안내</a>를 참고할 수 있습니다.</p>
        </>
      ) : null}
      <PrivacyInquiryEmailOverseasDetails headingLevel={headingLevel} />
      <Heading>Google Analytics 방문 통계의 국외 처리</Heading>
      <p>명로는 방문자 수와 유입 경로, 주요 기능의 이용 횟수를 파악해 서비스를 개선하기 위해 Google Analytics를 사용합니다. 이용자가 명로 페이지를 열면 브라우저가 Google Analytics 쿠키를 저장하고 아래 정보를 Google로 직접 전송합니다. 명로는 Google 신호와 광고 개인화 기능을 사용하지 않으며, Google Analytics 정보를 광고에 이용하지 않습니다.</p>
      <dl>
        <div><dt>이전받는 자(수탁자)</dt><dd>{GOOGLE_ANALYTICS_DISCLOSURE.processor.name}</dd></div>
        <div><dt>주소</dt><dd>{GOOGLE_ANALYTICS_DISCLOSURE.processor.address}</dd></div>
        <div><dt>개인정보 문의</dt><dd><a href={GOOGLE_ANALYTICS_DISCLOSURE.processor.contactUrl} rel="noreferrer" target="_blank">Google 개인정보 문의 양식</a></dd></div>
        <div><dt>이전 국가</dt><dd>{GOOGLE_ANALYTICS_DISCLOSURE.processingLocation}</dd></div>
        <div><dt>이전 항목</dt><dd>{GOOGLE_ANALYTICS_DISCLOSURE.items}</dd></div>
        <div><dt>보내지 않는 정보</dt><dd>{GOOGLE_ANALYTICS_DISCLOSURE.excluded}</dd></div>
        <div><dt>시기·방법</dt><dd>{GOOGLE_ANALYTICS_DISCLOSURE.method}</dd></div>
        <div><dt>목적</dt><dd>{GOOGLE_ANALYTICS_DISCLOSURE.purpose}</dd></div>
        <div><dt>보유·이용 기간</dt><dd>{GOOGLE_ANALYTICS_DISCLOSURE.retention}</dd></div>
        <div><dt>거부 방법·절차</dt><dd>{GOOGLE_ANALYTICS_DISCLOSURE.refusalMethod}</dd></div>
        <div><dt>거부 효과</dt><dd>{GOOGLE_ANALYTICS_DISCLOSURE.refusalEffect}</dd></div>
      </dl>
      <p>
        Google이 이 정보를 처리하는 방식은 {" "}
        <a href={GOOGLE_ANALYTICS_DISCLOSURE.sourceUrls.partnerSites} rel="noreferrer" target="_blank">
          Google 서비스를 사용하는 사이트의 정보 이용 방식
        </a>
        에서, Google의 데이터센터 위치는 {" "}
        <a href={GOOGLE_ANALYTICS_DISCLOSURE.sourceUrls.dataCenters} rel="noreferrer" target="_blank">
          Google 데이터센터 위치
        </a>
        에서 확인할 수 있습니다. 수집 거부용 부가기능은 {" "}
        <a href={GOOGLE_ANALYTICS_DISCLOSURE.sourceUrls.optOut} rel="noreferrer" target="_blank">
          Google Analytics 차단 브라우저 부가기능
        </a>
        에서 설치할 수 있습니다. Google Analytics 정보 최종 확인일은 {GOOGLE_ANALYTICS_DISCLOSURE.verifiedAt}입니다.
      </p>
      <Heading>OpenAI AI 리딩 국외이전</Heading>
      <p>AI 리딩 생성에는 OpenAI OpCo, LLC의 Global API를 사용합니다. 아래 국외이전 세부 내용은 로그인하지 않아도 언제든 확인할 수 있습니다.</p>
      <AiOverseasTransferDetails headingLevel={headingLevel} />
      <Heading>개인정보 파기 절차와 방법</Heading>
      <p>보유기간이 끝나거나 처리 목적이 달성된 개인정보는 지체 없이 파기 대상으로 확정합니다. 이용자가 개별 리딩이나 계정을 삭제하면 운영 데이터베이스의 관련 레코드를 복구 유예 없이 영구 삭제하고, 계정 삭제 시 Redis 세션과 현재 브라우저의 해당 계정 오늘의 카드 값도 삭제합니다. 질문·선택지·관심 분야와 원본 출생정보는 요청 처리가 끝나면 별도로 보유하지 않습니다.</p>
      {macRelease
        ? <p>전자적 기록은 해당 저장소의 삭제 기능으로 복구 대상에서 제거합니다. 명로가 직접 관리하는 서버 로그는 7일을 지나면 조회·이용하지 않으며 만료 파일을 정리합니다. 기존 AWS CloudWatch 기록은 최대 30일 동안만 운영 조회·이용하고, 만료·삭제 대상으로 표시된 후 공급자의 물리적 삭제에는 통상 추가 72시간이 걸리며 더 오래 걸릴 수 있습니다. 기존 AWS 백업과 외부 사업자가 별도로 보유하는 기록은 각각의 보유·삭제 기준을 따릅니다.</p>
        : <p>전자적 기록은 해당 저장소의 삭제 기능으로 복구 대상에서 제거합니다. 재해복구용 자동 백업은 최대 7일, 운영 로그는 명로의 운영 조회·이용 기준 최대 30일이 지나면 각 인프라의 보유 정책에 따라 만료·삭제됩니다. 외부 처리자의 자체 보유분은 위 수탁·국외이전 항목에 적힌 기준을 따릅니다.</p>}
      <Heading>이용자 권리와 이의제기</Heading>
      <p>이용자는 계정 설정에서 저장한 리딩의 삭제, 계정 삭제와 AI 국외이전 동의 철회를 직접 할 수 있습니다. 개인정보의 열람·정정·삭제·처리정지, 동의 철회와 처리 결과에 대한 이의제기는 <a href={`mailto:${LEGAL_METADATA.privacyEmail}`}>{LEGAL_METADATA.privacyEmail}</a>로 요청할 수 있습니다. 이 주소로 보낸 메일은 Google Workspace에서 직접 수신·저장·회신하며, 세부 내용은 위 문의 이메일(일반 문의·개인정보 권리행사) 국외 처리 항목을 따릅니다. 명로는 본인 여부를 확인한 뒤 관련 법령에 따라 처리하고, 요청을 전부 또는 일부 받아들이기 어려운 경우에는 그 사유와 이의제기 방법을 안내합니다.</p>
      <p>
        개인정보 침해에 관한 별도 상담이나 분쟁조정이 필요한 경우 {" "}
        <a href="https://www.kopico.go.kr" rel="noreferrer" target="_blank">개인정보분쟁조정위원회</a>
        {" "}또는{" "}
        <a href="https://privacy.kisa.or.kr" rel="noreferrer" target="_blank">개인정보침해 신고센터</a>
        를 이용할 수 있습니다.
      </p>
      <Heading>쿠키</Heading>
      <p>명로는 로그인·가입 상태를 유지하기 위해 <code>MYEONGRO_SESSION</code> 쿠키를 자동으로 생성합니다. 이 쿠키에는 계정정보 자체가 아니라 서버의 세션을 찾기 위한 임의 식별값만 들어가며, 세션은 30분 동안 사용하지 않으면 만료됩니다. 운영 환경의 쿠키에는 HttpOnly, Secure와 SameSite=Lax 보호 설정을 적용합니다.</p>
      <p>브라우저 설정에서 쿠키 저장을 거부하거나 기존 쿠키를 삭제할 수 있습니다. 다만 이 경우 로그인, 가입, AI 리딩 생성과 저장 기록 조회 등 인증이 필요한 기능을 이용할 수 없습니다.</p>
      <p>명로는 방문 통계를 위해 Google Analytics 쿠키(<code>_ga</code> 등)를 사용합니다. 이 쿠키는 브라우저를 구분하는 임의 식별값만 담고, 마지막 방문부터 최대 2년간 남습니다. 이 쿠키를 차단하거나 삭제해도 명로의 모든 기능을 그대로 이용할 수 있으며, 세부 내용과 거부 방법은 위 Google Analytics 방문 통계의 국외 처리 항목을 따릅니다. 명로는 광고 쿠키를 사용하지 않으며, 무료 오늘의 카드 값은 쿠키가 아닌 현재 브라우저 저장소에만 보관합니다. 무료 만세력에서 AI 사주로 넘어갈 때의 입력값은 현재 탭의 저장소에 잠시 보관했다가 로그인과 AI 사주 이용 동의를 마치면 삭제합니다.</p>
      <Heading>개인정보 보호책임자와 문의처</Heading>
      <dl>
        <div><dt>개인정보 보호책임자</dt><dd>{LEGAL_METADATA.operatorName}</dd></div>
        <div><dt>일반 문의</dt><dd><a href={`mailto:${LEGAL_METADATA.contactEmail}`}>{LEGAL_METADATA.contactEmail}</a></dd></div>
        <div><dt>개인정보 권리행사</dt><dd><a href={`mailto:${LEGAL_METADATA.privacyEmail}`}>{LEGAL_METADATA.privacyEmail}</a></dd></div>
      </dl>
      <Heading>안전성 확보 조치</Heading>
      <p>질문·선택지 원문은 명로 데이터베이스와 운영 로그에 남기지 않고, 인증 비밀 값은 서버 환경에서 관리합니다. 질문 입력 전 일부 직접 식별정보 형식을 자동 검사하지만 모든 개인정보나 민감한 내용을 탐지한다고 보장하지 않습니다.</p>
    </div>
  );
}

function ContractPerformanceBasis() {
  return (
    <>
      <a href="https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335389" rel="noreferrer" target="_blank">
        개인정보 보호법 제15조 제1항 제4호
      </a>
      에 따른 계약 이행 및 이용자 요청 처리
    </>
  );
}

function OverseasTransferConsentBasis() {
  return (
    <>
      <a href="https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029331979" rel="noreferrer" target="_blank">
        개인정보 보호법 제28조의8 제1항 제1호
      </a>
      에 따른 국외이전 별도 동의
    </>
  );
}

function DocumentMeta({ version, effectiveDate = LEGAL_METADATA.effectiveDate }: {
  version: string;
  effectiveDate?: string;
}) {
  return (
    <p className="consent-document-meta">
      문서 버전 {version} · 시행일 {effectiveDate}
    </p>
  );
}

function PrivacyInquiryEmailOverseasDetails({
  headingLevel,
}: {
  headingLevel: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const { processors } = PRIVACY_INQUIRY_EMAIL_PROCESSING;

  return (
    <>
      <Heading>문의 이메일(일반 문의·개인정보 권리행사) 국외 처리</Heading>
      <p>
        서비스 이용에 관한 일반 문의와 개인정보 권리행사 메일은 싱가포르 소재 Google Asia Pacific Pte. Ltd.의
        Google Workspace를 통해 아래 공개된 위치에서 처리될 수 있습니다. 이 처리는 이용자가 요청한 서비스 문의·권리행사 처리에
        필요한 위탁·보관으로, 개인정보 보호법 제28조의8 제1항 제3호 가목에 따라 이
        처리방침으로 공개합니다. CDPA는 처리 계약이며 그 수락 자체가 국외이전의 법적 근거를 대신하지 않습니다.
      </p>
      <dl>
        <div><dt>처리 항목</dt><dd>{PRIVACY_INQUIRY_EMAIL_PROCESSING.items}</dd></div>
        <div><dt>시기·방법</dt><dd>{PRIVACY_INQUIRY_EMAIL_PROCESSING.method}</dd></div>
        <div><dt>명로 보유기간</dt><dd>{PRIVACY_INQUIRY_EMAIL_PROCESSING.operatorRetention}</dd></div>
        <div><dt>거부 방법·절차</dt><dd>{PRIVACY_INQUIRY_EMAIL_PROCESSING.refusalMethod}</dd></div>
        <div><dt>거부 효과</dt><dd>{PRIVACY_INQUIRY_EMAIL_PROCESSING.refusalEffect}</dd></div>
      </dl>
      <p><strong>Google Workspace</strong></p>
      <dl>
        <div><dt>수탁자</dt><dd>{processors.google.name}</dd></div>
        <div><dt>주소</dt><dd>{processors.google.address}</dd></div>
        <div><dt>개인정보 문의</dt><dd><a href={processors.google.contactUrl} rel="noreferrer" target="_blank">Google Workspace 개인정보 담당팀 문의</a> (Workspace 관리자 로그인 필요). 이용자는 명로 문의처를 통해 권리를 행사할 수 있습니다.</dd></div>
        <div><dt>계약 법인 소재국과 처리 위치</dt><dd>{processors.google.country}</dd></div>
        <div><dt>처리 목적</dt><dd>{processors.google.purpose}</dd></div>
        <div><dt>보유·이용 기간</dt><dd>{processors.google.retention}</dd></div>
      </dl>
      <p>Business Starter에는 명로가 한국 저장 리전을 지정하지 않았습니다. 아래 국가는 공개 자료 기준 처리 가능 위치이며 모든 처리자가 모든 문의를 처리하거나 모든 국가에 저장되는 것은 아닙니다. 국내 처리 가능 위치인 대한민국은 국외 국가와 구분합니다.</p>
      <div className="consent-table-wrapper">
        <table className="consent-processing-table consent-processor-table">
          <caption>Google Workspace 문의 메일 처리 역할과 처리 가능 국가</caption>
          <thead>
            <tr>
              <th scope="col">역할·처리자</th>
              <th scope="col">국외 처리 가능 국가</th>
              <th scope="col">국내 처리 가능 위치</th>
              <th scope="col">목적·적용 조건</th>
            </tr>
          </thead>
          <tbody>
            {PRIVACY_INQUIRY_EMAIL_PROCESSING.processingRoles.map((entry) => (
              <tr key={entry.id}>
                <th scope="row">{entry.role}<br />{entry.processors}</th>
                <td data-label="국외 처리 가능 국가">{entry.countries.filter((country) => country !== "대한민국").join(", ")}</td>
                <td data-label="국내 처리 가능 위치">{entry.countries.some((country) => country === "대한민국") ? "대한민국" : "해당 역할의 공개 위치 없음"}</td>
                <td data-label="목적·적용 조건">{entry.purpose}. {entry.condition}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        수령 법인은 <a href={processors.google.sourceUrls.contractingParty} rel="noreferrer" target="_blank">Google 계약 법인 안내</a>, {" "}
        적용 처리자의 이름·국가·업무는 <a href={processors.google.sourceUrls.subprocessors} rel="noreferrer" target="_blank">Google Workspace 공식 하위처리자 목록</a>, {" "}
        저장 인프라는 <a href={processors.google.sourceUrls.dataCenters} rel="noreferrer" target="_blank">Google 공개 데이터센터 위치</a>를 참고합니다. {" "}
        AppSheet와 명로가 사용하지 않는 Assured Support 전용 업무 및 개발 중인 데이터센터는 위 표에서 제외했습니다.
        하위처리자 원문 갱신일 {PRIVACY_INQUIRY_EMAIL_PROCESSING.sourceUpdatedAt} · 명로 최종 확인일 {PRIVACY_INQUIRY_EMAIL_PROCESSING.verifiedAt}.
      </p>
      <p>관리자 복구와 공급자 삭제 완료 기간은 <a href={processors.google.sourceUrls.recovery} rel="noreferrer" target="_blank">Google Workspace 복구·삭제 안내</a>와 {" "}
        <a href={processors.google.sourceUrls.cdpa} rel="noreferrer" target="_blank">Google Cloud 데이터 처리 부속약정(CDPA) 제6조</a>를 따릅니다. 명로의 최대 30일 보관 상한은 모든 공급자 사본이 30일 안에 물리적으로 삭제된다는 뜻이 아닙니다.</p>
    </>
  );
}

function AiOverseasTransferDetails({
  headingLevel,
}: {
  headingLevel: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const { directRecipient, dynamicProcessor, processorGroups } = OPENAI_TRANSFER_SNAPSHOT;
  return (
    <>
      <Heading>이전되는 개인정보 항목</Heading>
      <ul>
        <li>이용자가 작성한 타로·사주 질문과 선택지</li>
        <li>타로 카드 선택 정보와 리딩 유형</li>
        <li>사주 원본 출생정보로 명로 서버에서 계산한 확정 기둥·일간·오행·십성·합충·현재 대운·세운·불확실성 등의 최소 명식 정보와 관심 분야</li>
      </ul>
      <p>원본 생년월일, 출생시각과 출생 시·도, 로그인 이메일, OAuth 식별자, 명로 사용자 ID와 사용자 연계 safety_identifier는 OpenAI API에 전송하지 않습니다.</p>
      <Heading>이전 국가</Heading>
      <p>
        직접 이전받는 자의 소재국이자 주된 고지 국가는 미국입니다. 다만 Global API는
        미국에서만 처리되는 서비스가 아니며, 아래 OpenAI 계열사와 하위처리자의 공개
        처리 가능 국가에서 처리될 수 있습니다.
      </p>
      <p>
        국외 처리 가능 국가: {OPENAI_OVERSEAS_PROCESSING_COUNTRIES.join(", ")}
      </p>
      <p>
        국내 처리 가능 위치: {OPENAI_DOMESTIC_PROCESSING_COUNTRIES.join(", ")}
      </p>
      <div className="consent-table-wrapper">
        <table className="consent-processing-table consent-processor-table">
          <caption>OpenAI API 외부 처리자와 처리 가능 국가</caption>
          <thead>
            <tr>
              <th scope="col">역할</th>
              <th scope="col">처리자</th>
              <th scope="col">처리 가능 국가</th>
              <th scope="col">목적·적용 조건</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">직접 이전받는 자</th>
              <td data-label="처리자">{directRecipient.name}</td>
              <td data-label="처리 가능 국가">{directRecipient.country}</td>
              <td data-label="목적·적용 조건">{directRecipient.purpose}</td>
            </tr>
            {processorGroups.flatMap((group) =>
              group.processors.map((processor, processorIndex) => (
                <tr key={`${group.id}-${processor.name}`}>
                  {processorIndex === 0 ? (
                    <th scope="rowgroup" rowSpan={group.processors.length}>{group.label}</th>
                  ) : (
                    // Hidden beside the rowSpan header on wide screens; heads the card once rows stack on phones.
                    <th aria-hidden="true" className="consent-rowgroup-repeat">{group.label}</th>
                  )}
                  <td data-label="처리자">{processor.name}</td>
                  <td data-label="처리 가능 국가">{processor.countries.join(", ")}</td>
                  <td data-label="목적·적용 조건">
                    {processor.purpose}
                    {"condition" in processor ? ` · ${processor.condition}` : ""}
                  </td>
                </tr>
              )),
            )}
            <tr>
              <th scope="row">동적 네트워크 처리</th>
              <td data-label="처리자">{dynamicProcessor.name}</td>
              <td data-label="처리 가능 국가">{dynamicProcessor.location}</td>
              <td data-label="목적·적용 조건">{dynamicProcessor.purpose}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        위 표의 정적 처리 국가 수는 국내 위치를 포함해 {OPENAI_PUBLISHED_PROCESSING_COUNTRIES.length}개입니다.
        모든 처리자가 모든 요청을 처리하는 것은 아닙니다. 고객지원 업체는 지원 요청에서
        내용을 공유한 경우, 콘텐츠 검토 업체는 관련 콘텐츠가 안전 검토 대상으로 분류된
        경우 등에 한해 적용될 수 있습니다. {dynamicProcessor.name}는 이용자와 가장 가까운
        데이터센터를 사용할 수 있어 Global 경로의 전체 국가를 폐쇄 목록으로 확정할 수 없습니다.
      </p>
      <p>
        OpenAI 원문 갱신일 {OPENAI_TRANSFER_SNAPSHOT.sourceUpdatedAt} · 명로 최종 확인일 {OPENAI_TRANSFER_SNAPSHOT.verifiedAt}. 최신 처리자와 소재지는 {" "}
        <a href={OPENAI_TRANSFER_SNAPSHOT.sourceUrl} rel="noreferrer" target="_blank">
          OpenAI 하위처리자 목록
        </a>
        에서 확인할 수 있습니다.
      </p>
      <Heading>이전 시기와 방법</Heading>
      <p>이용자가 AI 리딩 생성을 요청할 때 암호화된 통신망을 통해 API 방식으로 이전됩니다.</p>
      <Heading>이전받는 자와 연락처</Heading>
      <dl>
        <div><dt>법인명</dt><dd>{directRecipient.name}</dd></div>
        <div><dt>주소</dt><dd>{directRecipient.address}</dd></div>
        <div><dt>개인정보 문의</dt><dd>{directRecipient.contact}</dd></div>
      </dl>
      <Heading>이전 목적</Heading>
      <p>입력 내용과 계산 정보를 바탕으로 AI 타로·사주 리딩 콘텐츠를 생성하기 위해 처리합니다.</p>
      <Heading>보유·이용 기간</Heading>
      <p>명로는 Chat Completions API 요청에 store=false를 설정해 OpenAI 응답 저장 기능을 비활성화합니다. 다만 오남용 감시 로그에 입력과 출력이 포함되어 최대 30일 보관될 수 있고, 적용되는 프롬프트 캐시는 최대 24시간 보관될 수 있습니다. store=false는 이러한 오남용 감시 로그와 프롬프트 캐시를 제거하지 않습니다. 법적 의무가 있거나 서비스 또는 제3자를 위해로부터 보호하기 위해 합리적으로 필요한 경우 더 오래 보관될 수 있으며, OpenAI는 API 입력을 명시적 선택 없이 모델 학습에 사용하지 않습니다.</p>
      <Heading>동의 거부와 철회</Heading>
      <p>동의를 거부하거나 계정 설정에서 철회할 수 있습니다. 이 경우 신규 AI 타로·사주 리딩은 생성할 수 없지만, 무료 오늘의 운세와 기존 기록의 열람·삭제는 계속 이용할 수 있습니다.</p>
    </>
  );
}
