import { CategoryMeta, FlashCard } from '../types/flashcard';

export const TOPIC_NAME = 'Kinh tế - xã hội Việt Nam';

export const IMG_SOCIETY = '/src/assets/images/vn_society_urban_1797557402937.jpg';
export const IMG_AGRI = '/src/assets/images/vn_agriculture_delta_1797557399464.jpg';
export const IMG_INDUSTRY = '/src/assets/images/vn_industry_energy_1797557399972.jpg';
export const IMG_SERVICE = '/src/assets/images/vn_transport_tourism_1797557401810.jpg';
export const IMG_HIGHLANDS = '/src/assets/images/vn_highlands_regions_1797557400078.jpg';
export const IMG_MARITIME = '/src/assets/images/vn_maritime_islands_1797557399500.jpg';

export const CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'Tất cả 30 thẻ', shortLabel: 'Tất cả' },
  { id: 'dan-cu', label: 'Dân cư & Xã hội', shortLabel: 'Dân cư' },
  { id: 'nong-lam-thuy', label: 'Nông – Lâm – Thủy sản', shortLabel: 'Nông – Lâm – Thủy' },
  { id: 'cong-nghiep', label: 'Công nghiệp', shortLabel: 'Công nghiệp' },
  { id: 'dich-vu', label: 'Dịch vụ', shortLabel: 'Dịch vụ' },
  { id: 'vung-kinh-te', label: '7 Vùng kinh tế', shortLabel: '7 Vùng kinh tế' },
  { id: 'bien-dao-lien-ket', label: 'Liên kết & Biển đảo', shortLabel: 'Liên kết & Biển đảo' },
];

export const INITIAL_FLASHCARDS: FlashCard[] = [
  {
    id: '01',
    category: 'dan-cu',
    topic: TOPIC_NAME,
    title: 'Cộng đồng các dân tộc Việt Nam',
    region: 'Toàn lãnh thổ Việt Nam',
    shortDesc: 'Việt Nam là quốc gia đa dân tộc gồm 54 dân tộc anh em cùng chung sống đoàn kết, tạo nên bản sắc văn hóa phong phú và thống nhất.',
    keyTakeaway: '54 dân tộc bình đẳng, đoàn kết; dân tộc Kinh chiếm khoảng 85,3% dân số, các dân tộc thiểu số giàu truyền thống sản xuất và văn hóa.',
    image: IMG_SOCIETY,
    videoUrl: 'https://youtu.be/fafXjsIaN-o',
    knowledge: [
      {
        label: 'Cơ cấu thành phần dân tộc',
        detail: 'Nước ta có 54 dân tộc; dân tộc Kinh chiếm đa số (khoảng 85,3%), 53 dân tộc thiểu số chiếm khoảng 14,7% tổng dân số cả nước.',
      },
      {
        label: 'Đặc điểm phân bố theo không gian',
        detail: 'Người Kinh phân bố chủ yếu ở đồng bằng, trung du và duyên hải; các dân tộc thiểu số cư trú tập trung tại miền núi, trung du và cao nguyên, nhưng ngày càng đan xen rộng rãi.',
      },
      {
        label: 'Kinh nghiệm sản xuất và bản sắc văn hóa',
        detail: 'Mỗi dân tộc có ngôn ngữ, trang phục, lễ hội và tri thức canh tác riêng như trồng lúa nước, ruộng bậc thang, nghề dệt thổ cẩm, đan lát và chăn nuôi đại gia súc.',
      },
      {
        label: 'Phát triển kinh tế - xã hội vùng dân tộc',
        detail: 'Nhà nước ưu tiên đầu tư hạ tầng giao thông, điện lưới, giáo dục, y tế và bảo tồn văn hóa, góp phần nâng cao đời sống đồng bào miền núi, biên giới.',
      },
    ],
    quiz: [
      {
        question: 'Việt Nam hiện có bao nhiêu dân tộc cùng chung sống?',
        options: ['52 dân tộc', '53 dân tộc', '54 dân tộc', '56 dân tộc'],
        correctIndex: 2,
        explanation: 'Việt Nam là một quốc gia thống nhất gồm 54 dân tộc anh em (dân tộc Kinh và 53 dân tộc thiểu số).',
      },
      {
        question: 'Địa bàn cư trú chủ yếu của phần lớn các dân tộc thiểu số nước ta là khu vực nào?',
        options: ['Các đồng bằng châu thổ lớn', 'Miền núi, trung du và cao nguyên', 'Các đô thị lớn ven biển', 'Các đảo xa bờ'],
        correctIndex: 1,
        explanation: 'Các dân tộc thiểu số phân bố chủ yếu ở Trung du và miền núi Bắc Bộ, Trường Sơn – Tây Nguyên và một số vùng cực Nam Trung Bộ, Nam Bộ.',
      },
      {
        question: 'Nét thay đổi nổi bật trong phân bố các dân tộc Việt Nam hiện nay là gì?',
        options: [
          'Tách biệt hoàn toàn giữa các vùng',
          'Ngày càng đan xen rộng rãi trên nhiều địa bàn',
          'Chỉ tập trung tại vùng núi phía Bắc',
          'Không có sự giao lưu văn hóa',
        ],
        correctIndex: 1,
        explanation: 'Quá trình phát triển kinh tế, mở rộng giao thông và di cư làm cho các dân tộc ngày càng cư trú đan xen và gắn kết mật thiết.',
      },
    ],
  },
  {
    id: '02',
    category: 'dan-cu',
    topic: TOPIC_NAME,
    title: 'Dân số và phân bố dân cư',
    region: 'Toàn quốc — tập trung cao ở đồng bằng',
    shortDesc: 'Quy mô dân số đông (trên 100 triệu người), đang trong thời kì cơ cấu dân số vàng nhưng bước vào xu hướng già hóa, phân bố không đều giữa các vùng.',
    keyTakeaway: 'Dân số đông mang lại thị trường lớn và nguồn lao động dồi dào; mật độ dân số cao nhất ở Đồng bằng sông Hồng, thấp nhất ở Tây Nguyên và miền núi.',
    image: IMG_SOCIETY,
    videoUrl: 'https://youtu.be/yLvaWkVC34g',
    knowledge: [
      {
        label: 'Quy mô và gia tăng dân số',
        detail: 'Dân số Việt Nam đã vượt mốc 100 triệu người (đứng thứ 3 Đông Nam Á). Tỉ lệ gia tăng dân số tự nhiên giảm dần nhưng quy mô tăng hằng năm vẫn đáng kể.',
      },
      {
        label: 'Cơ cấu dân số theo tuổi và giới tính',
        detail: 'Nước ta đang ở giai đoạn cơ cấu dân số vàng (tỉ lệ nhóm tuổi lao động cao), đồng thời tỉ trọng người cao tuổi tăng nhanh báo hiệu xu hướng già hóa dân số.',
      },
      {
        label: 'Phân bố không đều giữa đồng bằng và miền núi',
        detail: 'Dân cư tập trung rất đông tại Đồng bằng sông Hồng, Đông Nam Bộ và ven biển; thưa thớt ở Trung du và miền núi Bắc Bộ, Tây Nguyên.',
      },
      {
        label: 'Sự khác biệt giữa nông thôn và thành thị',
        detail: 'Phần lớn dân số vẫn sinh sống ở nông thôn (trên 60%), song tỉ lệ dân thành thị tăng đều theo tiến trình công nghiệp hóa và phát triển dịch vụ.',
      },
    ],
    quiz: [
      {
        question: 'Vùng nào có mật độ dân số cao nhất cả nước?',
        options: ['Đồng bằng sông Cửu Long', 'Đồng bằng sông Hồng', 'Đông Nam Bộ', 'Bắc Trung Bộ'],
        correctIndex: 1,
        explanation: 'Đồng bằng sông Hồng có lịch sử khai thác lâu đời, đất đai màu mỡ và kinh tế phát triển nên có mật độ dân số cao nhất cả nước.',
      },
      {
        question: 'Xu hướng biến đổi nổi bật trong cơ cấu tuổi dân số Việt Nam hiện nay là gì?',
        options: [
          'Tỉ trọng nhóm 0–14 tuổi tăng rất nhanh',
          'Đang ở thời kì dân số vàng và có xu hướng già hóa',
          'Thiếu hụt hoàn toàn lực lượng lao động trẻ',
          'Cơ cấu tuổi không thay đổi qua các thập kỉ',
        ],
        correctIndex: 1,
        explanation: 'Nhờ kiểm soát mức sinh tốt và tuổi thọ trung bình tăng, Việt Nam đang hưởng lợi thế cơ cấu dân số vàng đồng thời chuyển dần sang giai đoạn già hóa.',
      },
      {
        question: 'Sự phân bố dân cư chưa hợp lí gây ra hệ quả chủ yếu nào?',
        options: [
          'Thuận lợi tuyệt đối cho khai thác tài nguyên miền núi',
          'Khó khăn cho sử dụng lao động và khai thác tài nguyên giữa các vùng',
          'Xóa bỏ chênh lệch hạ tầng giữa thành thị và nông thôn',
          'Giảm nhu cầu nhà ở ở các thành phố lớn',
        ],
        correctIndex: 1,
        explanation: 'Nơi giàu tài nguyên như miền núi, cao nguyên lại thiếu lao động, trong khi đồng bằng và đô thị lớn chịu áp lực về việc làm, nhà ở và môi trường.',
      },
    ],
  },
  {
    id: '03',
    category: 'dan-cu',
    topic: TOPIC_NAME,
    title: 'Lao động và việc làm',
    region: 'Toàn quốc — chuyển dịch mạnh sang công nghiệp & dịch vụ',
    shortDesc: 'Nguồn lao động dồi dào, cần cù và tiếp thu nhanh công nghệ mới; cơ cấu lao động đang chuyển dịch mạnh theo hướng hiện đại.',
    keyTakeaway: 'Tỉ lệ lao động đã qua đào tạo tăng dần; giải pháp trọng tâm là phát triển đa dạng ngành nghề, đào tạo nghề gắn với nhu cầu thị trường.',
    image: IMG_SOCIETY,
    videoUrl: 'https://youtu.be/Xkwi1dR4uiQ',
    knowledge: [
      {
        label: 'Quy mô và chất lượng nguồn lao động',
        detail: 'Lực lượng lao động chiếm hơn 50% tổng dân số, mỗi năm bổ sung thêm hàng trăm nghìn người. Trình độ chuyên môn kĩ thuật không ngừng được nâng cao.',
      },
      {
        label: 'Chuyển dịch cơ cấu lao động theo ngành',
        detail: 'Tỉ trọng lao động trong nông, lâm nghiệp và thủy sản giảm nhanh; tỉ trọng lao động trong công nghiệp, xây dựng và dịch vụ tăng mạnh.',
      },
      {
        label: 'Thực trạng việc làm ở thành thị và nông thôn',
        detail: 'Khu vực thành thị đối mặt với áp lực thất nghiệp cơ cấu và cạnh tranh kĩ năng; khu vực nông thôn còn tình trạng thiếu việc làm theo mùa vụ.',
      },
      {
        label: 'Hướng giải quyết việc làm bền vững',
        detail: 'Đẩy mạnh đào tạo nghề chất lượng cao, phát triển công nghiệp và dịch vụ, hỗ trợ khởi nghiệp, mở rộng xuất khẩu lao động và phân bố lại nguồn nhân lực.',
      },
    ],
    quiz: [
      {
        question: 'Cơ cấu lao động theo ngành kinh tế của Việt Nam đang chuyển dịch theo xu hướng nào?',
        options: [
          'Tăng tỉ trọng nông nghiệp, giảm công nghiệp',
          'Giảm tỉ trọng nông, lâm, thủy sản; tăng công nghiệp, xây dựng và dịch vụ',
          'Chỉ tăng tỉ trọng khu vực khai khoáng',
          'Giữ nguyên không đổi suốt nhiều năm',
        ],
        correctIndex: 1,
        explanation: 'Quá trình công nghiệp hóa và phát triển dịch vụ làm giảm tỉ trọng lao động nông nghiệp và tăng mạnh lao động ở khu vực công nghiệp – dịch vụ.',
      },
      {
        question: 'Hạn chế lớn cần khắc phục của nguồn lao động nước ta hiện nay là gì?',
        options: [
          'Quy mô lao động quá nhỏ',
          'Thiếu đức tính cần cù, sáng tạo',
          'Tỉ lệ lao động có bằng cấp, chứng chỉ nghề còn thấp so với yêu cầu hiện đại hóa',
          'Không có lao động trong độ tuổi thanh niên',
        ],
        correctIndex: 2,
        explanation: 'Dù chất lượng đã cải thiện rõ rệt, tỉ lệ lao động qua đào tạo có bằng cấp, chứng chỉ vẫn cần tiếp tục nâng cao để đáp ứng kinh tế số và công nghệ cao.',
      },
      {
        question: 'Giải pháp nào giúp hạn chế tình trạng thiếu việc làm ở nông thôn hiệu quả nhất?',
        options: [
          'Thu hẹp diện tích sản xuất nông nghiệp',
          'Đa dạng hóa ngành nghề nông thôn, phát triển chế biến và làng nghề',
          'Cấm dịch chuyển lao động sang các khu công nghiệp',
          'Chỉ tập trung độc canh một loại cây lương thực',
        ],
        correctIndex: 1,
        explanation: 'Phát triển tiểu thủ công nghiệp, chế biến nông sản, dịch vụ và nông nghiệp hàng hóa tạo việc làm ổn định quanh năm cho lao động nông thôn.',
      },
    ],
  },
  {
    id: '04',
    category: 'dan-cu',
    topic: TOPIC_NAME,
    title: 'Đô thị hóa ở Việt Nam',
    region: 'Mạng lưới đô thị toàn quốc — nổi bật Hà Nội & TP.HCM',
    shortDesc: 'Quá trình đô thị hóa diễn ra ngày càng nhanh với số lượng đô thị tăng, quy mô mở rộng và vai trò dẫn dắt tăng trưởng kinh tế ngày càng lớn.',
    keyTakeaway: 'Tỉ lệ dân thành thị gần 40%; Hà Nội và TP. Hồ Chí Minh là hai đô thị đặc biệt đóng vai trò trung tâm kinh tế, văn hóa, khoa học lớn nhất.',
    image: IMG_SOCIETY,
    videoUrl: 'https://youtu.be/0WFSQaINp6I',
    knowledge: [
      {
        label: 'Tốc độ và tỉ lệ dân thành thị',
        detail: 'Tỉ lệ dân số sống tại khu vực thành thị tăng liên tục qua các năm (đạt khoảng 37%–38%), song vẫn thấp hơn mức trung bình của thế giới và nhiều nước Đông Nam Á.',
      },
      {
        label: 'Hệ thống phân loại và phân bố đô thị',
        detail: 'Mạng lưới đô thị gồm 6 loại từ loại đặc biệt đến loại V; tập trung dày đặc nhất tại Đồng bằng sông Hồng và Đông Nam Bộ.',
      },
      {
        label: 'Tác động tích cực đến phát triển',
        detail: 'Đô thị là động lực tăng trưởng GDP, trung tâm thu hút đầu tư, đổi mới sáng tạo, tạo nhiều việc làm và nâng cao chất lượng dịch vụ xã hội.',
      },
      {
        label: 'Thách thức và hướng phát triển đô thị xanh',
        detail: 'Đô thị hóa nhanh tạo sức ép về giao thông, nhà ở, ngập úng và ô nhiễm không khí; cần quy hoạch đô thị thông minh, giao thông công cộng và không gian xanh.',
      },
    ],
    quiz: [
      {
        question: 'Hai đô thị loại đặc biệt của Việt Nam là những thành phố nào?',
        options: ['Đà Nẵng và Hải Phòng', 'Hà Nội và Thành phố Hồ Chí Minh', 'Cần Thơ và Huế', 'Quảng Ninh và Khánh Hòa'],
        correctIndex: 1,
        explanation: 'Hà Nội và Thành phố Hồ Chí Minh là hai đô thị loại đặc biệt giữ vai trò đầu tàu về chính trị, kinh tế, tài chính và khoa học công nghệ.',
      },
      {
        question: 'Tác động tích cực lớn nhất của đô thị hóa đối với nền kinh tế là gì?',
        options: [
          'Làm tăng tỉ trọng nông nghiệp truyền thống',
          'Thúc đẩy chuyển dịch cơ cấu kinh tế và tăng trưởng công nghiệp – dịch vụ',
          'Giảm nhu cầu kết nối hạ tầng giao thông',
          'Làm giảm tốc độ trao đổi hàng hóa',
        ],
        correctIndex: 1,
        explanation: 'Các đô thị tập trung cơ sở hạ tầng, vốn, lao động trình độ cao và thị trường tiêu thụ lớn, thúc đẩy mạnh chuyển dịch sang công nghiệp và dịch vụ.',
      },
      {
        question: 'Vấn đề cần ưu tiên giải quyết tại các đô thị lớn nước ta hiện nay là gì?',
        options: [
          'Mở rộng đất trồng lúa ngay trong nội đô',
          'Ùn tắc giao thông, ô nhiễm môi trường và áp lực hạ tầng xã hội',
          'Thiếu hụt hoàn toàn các trung tâm thương mại',
          'Giảm mật độ kết nối viễn thông',
        ],
        correctIndex: 1,
        explanation: 'Phát triển giao thông công cộng, thoát nước đô thị, không gian xanh và quy hoạch vệ tinh là giải pháp thiết yếu giảm quá tải cho các đô thị lớn.',
      },
    ],
  },
  {
    id: '05',
    category: 'nong-lam-thuy',
    topic: TOPIC_NAME,
    title: 'Các nhân tố ảnh hưởng đến nông nghiệp',
    region: 'Đồng bằng, trung du, cao nguyên & ven biển',
    shortDesc: 'Nông nghiệp Việt Nam phát triển đa dạng nhờ nền tảng đất phù sa, đất đỏ ba-dan, khí hậu nhiệt đới ẩm gió mùa cùng tiến bộ khoa học công nghệ.',
    keyTakeaway: 'Tự nhiên quy định cơ cấu cây trồng nhiệt đới đa dạng; kinh tế - xã hội (chính sách, thị trường, công nghệ) quyết định hướng sản xuất hàng hóa.',
    image: IMG_AGRI,
    videoUrl: 'https://youtu.be/rGiE0EpFVj0',
    knowledge: [
      {
        label: 'Đất đai và địa hình',
        detail: 'Hai nhóm đất chủ lực là đất phù sa ở các đồng bằng (trồng lúa, hoa màu, cây ăn quả) và đất feralit ở đồi núi, cao nguyên (trồng cây công nghiệp lâu năm, lâm nghiệp).',
      },
      {
        label: 'Khí hậu nhiệt đới ẩm gió mùa và nguồn nước',
        detail: 'Nhiệt ẩm dồi dào cho phép trồng trọt quanh năm, xen canh tăng vụ; khí hậu phân hóa theo mùa và độ cao giúp trồng được cả cây cận nhiệt, ôn đới. Mạng lưới sông ngòi dày đặc cung cấp nước tưới.',
      },
      {
        label: 'Dân cư, cơ sở vật chất và khoa học công nghệ',
        detail: 'Nông dân giàu kinh nghiệm kết hợp hệ thống thủy lợi, cơ giới hóa, giống năng suất cao và công nghệ chế biến giúp nâng giá trị nông sản.',
      },
      {
        label: 'Chính sách, thị trường và thách thức thiên tai',
        detail: 'Chính sách phát triển nông nghiệp xanh, hội nhập xuất khẩu mở rộng đầu ra; đồng thời phải chủ động ứng phó bão, lũ lụt, hạn hán và xâm nhập mặn.',
      },
    ],
    quiz: [
      {
        question: 'Loại đất nào có giá trị lớn nhất để trồng cây công nghiệp lâu năm như cà phê, cao su, hồ tiêu?',
        options: ['Đất mặn ven biển', 'Đất feralit, đặc biệt là đất đỏ ba-dan', 'Đất phèn nặng', 'Đất cát ven biển'],
        correctIndex: 1,
        explanation: 'Đất feralit trên đá ba-dan tầng dày, giàu dinh dưỡng ở Tây Nguyên và Đông Nam Bộ rất thích hợp cho các vùng chuyên canh cây công nghiệp lâu năm.',
      },
      {
        question: 'Yếu tố khí hậu nào giúp miền Bắc nước ta trồng được các loại rau quả cận nhiệt và ôn đới?',
        options: [
          'Gió phơn Tây Nam khô nóng',
          'Có một mùa đông lạnh và sự phân hóa theo độ cao địa hình',
          'Nắng nóng gay gắt quanh năm',
          'Không có sự thay đổi thời tiết giữa các mùa',
        ],
        correctIndex: 1,
        explanation: 'Nhờ gió mùa Đông Bắc tạo mùa đông lạnh kết hợp địa hình núi cao, miền Bắc trồng được chè, rau vụ đông và nhiều cây ăn quả cận nhiệt, ôn đới.',
      },
      {
        question: 'Nhân tố nào có vai trò trực tiếp mở rộng đầu ra và định hướng sản xuất nông sản hàng hóa?',
        options: ['Thị trường tiêu thụ trong và ngoài nước', 'Độ dốc địa hình miền núi', 'Chế độ thủy triều', 'Lượng phù sa sông'],
        correctIndex: 0,
        explanation: 'Nhu cầu và tiêu chuẩn của thị trường nội địa cùng xuất khẩu quyết định quy mô, chất lượng và cơ cấu nông sản hàng hóa.',
      },
    ],
  },
  {
    id: '06',
    category: 'nong-lam-thuy',
    topic: TOPIC_NAME,
    title: 'Ngành trồng trọt và chăn nuôi',
    region: 'ĐBSCL, ĐBSH, Tây Nguyên, Đông Nam Bộ & miền núi',
    shortDesc: 'Trồng trọt giữ tỉ trọng cao với lúa gạo, cây công nghiệp và cây ăn quả xuất khẩu chủ lực; chăn nuôi chuyển mạnh sang quy mô trang trại công nghiệp.',
    keyTakeaway: 'ĐBSCL và ĐBSH là hai vùng trọng điểm lúa; Tây Nguyên và Đông Nam Bộ dẫn đầu cây công nghiệp lâu năm; chăn nuôi phát triển mạnh lợn, gia cầm, bò sữa.',
    image: IMG_AGRI,
    videoUrl: 'https://youtu.be/uwLwArQFuXg',
    knowledge: [
      {
        label: 'Sản xuất cây lương thực (lúa gạo)',
        detail: 'Lúa là cây lương thực chính, bảo đảm an ninh lương thực quốc gia và đưa Việt Nam vào nhóm nước xuất khẩu gạo hàng đầu thế giới; tập trung nhất ở ĐBSCL và ĐBSH.',
      },
      {
        label: 'Cây công nghiệp và cây ăn quả nhiệt đới',
        detail: 'Hình thành các vùng chuyên canh lớn: cà phê, hồ tiêu (Tây Nguyên), cao su, điều (Đông Nam Bộ), chè (Trung du và miền núi Bắc Bộ); trái cây nhiệt đới phong phú ở ĐBSCL và miền núi phía Bắc.',
      },
      {
        label: 'Xu hướng phát triển ngành chăn nuôi',
        detail: 'Tỉ trọng chăn nuôi ngày càng tăng, chuyển từ chăn nuôi nhỏ lẻ sang trang trại tập trung, ứng dụng công nghệ cao và kiểm soát an toàn sinh học.',
      },
      {
        label: 'Phân bố các vật nuôi chủ yếu',
        detail: 'Lợn và gia cầm tập trung ở hai đồng bằng lớn và Đông Nam Bộ (gần nguồn thức ăn và thị trường); trâu, bò phát triển mạnh ở Trung du miền núi Bắc Bộ, Bắc Trung Bộ và Tây Nguyên.',
      },
    ],
    quiz: [
      {
        question: 'Hai vùng trọng điểm sản xuất lúa lớn nhất nước ta là những vùng nào?',
        options: [
          'Tây Nguyên và Đông Nam Bộ',
          'Đồng bằng sông Cửu Long và Đồng bằng sông Hồng',
          'Bắc Trung Bộ và Duyên hải Nam Trung Bộ',
          'Trung du miền núi Bắc Bộ và Tây Nguyên',
        ],
        correctIndex: 1,
        explanation: 'Đồng bằng sông Cửu Long và Đồng bằng sông Hồng có diện tích đất phù sa rộng, trình độ thâm canh cao, tạo nên phần lớn sản lượng lúa cả nước.',
      },
      {
        question: 'Vùng nào dẫn đầu cả nước về diện tích và sản lượng cà phê?',
        options: ['Đồng bằng sông Hồng', 'Tây Nguyên', 'Duyên hải Nam Trung Bộ', 'Đồng bằng sông Cửu Long'],
        correctIndex: 1,
        explanation: 'Nhờ đất đỏ ba-dan màu mỡ và khí hậu cận xích đạo có mùa khô rõ rệt thuận lợi phơi sấy, Tây Nguyên là thủ phủ cà phê của Việt Nam.',
      },
      {
        question: 'Xu hướng nổi bật của ngành chăn nuôi nước ta hiện nay là gì?',
        options: [
          'Thu hẹp quy mô trang trại, quay về chăn thả tự nhiên hoàn toàn',
          'Phát triển chăn nuôi trang trại công nghiệp, ứng dụng công nghệ và gắn với chế biến',
          'Giảm hoàn toàn sản lượng gia cầm',
          'Chỉ nuôi trâu lấy sức kéo',
        ],
        correctIndex: 1,
        explanation: 'Chăn nuôi đang hiện đại hóa theo mô hình trang trại tập trung, khép kín, bảo đảm vệ sinh thú y và nâng cao giá trị sản phẩm.',
      },
    ],
  },
  {
    id: '07',
    category: 'nong-lam-thuy',
    topic: TOPIC_NAME,
    title: 'Lâm nghiệp Việt Nam',
    region: 'Trung du miền núi Bắc Bộ, Bắc Trung Bộ, Tây Nguyên',
    shortDesc: 'Lâm nghiệp vừa khai thác bền vững gỗ và lâm sản phục vụ công nghiệp chế biến, vừa đóng vai trò lá phổi xanh bảo vệ đất, nước và đa dạng sinh học.',
    keyTakeaway: 'Rừng được chia làm 3 loại: rừng đặc dụng, rừng phòng hộ và rừng sản xuất; trồng rừng và cấp chứng chỉ rừng bền vững là hướng đi trọng tâm.',
    image: IMG_HIGHLANDS,
    videoUrl: 'https://youtu.be/Ix0JBGtIA2g',
    knowledge: [
      {
        label: 'Ba loại rừng và chức năng sinh thái',
        detail: 'Rừng đặc dụng (vườn quốc gia, khu bảo tồn) giữ gìn nguồn gen; rừng phòng hộ chắn gió cát, ngăn lũ đầu nguồn; rừng sản xuất cung cấp nguyên liệu gỗ và lâm sản.',
      },
      {
        label: 'Biến động diện tích và độ che phủ rừng',
        detail: 'Nhờ đẩy mạnh trồng mới và khoanh nuôi tái sinh, tổng diện tích rừng và tỉ lệ che phủ rừng của Việt Nam đạt trên 42%, tuy nhiên chất lượng rừng tự nhiên cần tiếp tục bảo vệ nghiêm ngặt.',
      },
      {
        label: 'Khai thác, chế biến gỗ và lâm sản ngoài gỗ',
        detail: 'Sản lượng gỗ khai thác từ rừng trồng tăng nhanh, cung cấp nguyên liệu cho ngành chế biến đồ gỗ xuất khẩu hàng đầu khu vực, cùng các sản phẩm quế, hồi, tre nứa, dược liệu.',
      },
      {
        label: 'Phát triển lâm nghiệp bền vững',
        detail: 'Thực hiện giao đất giao rừng, phát triển mô hình nông – lâm kết hợp, mở rộng diện tích rừng có chứng chỉ quản lí bền vững (FSC) và dịch vụ hấp thụ các-bon.',
      },
    ],
    quiz: [
      {
        question: 'Các vườn quốc gia như Cúc Phương, Phong Nha – Kẻ Bàng, Cát Tiên thuộc loại rừng nào?',
        options: ['Rừng sản xuất', 'Rừng đặc dụng', 'Rừng phòng hộ chắn cát', 'Rừng trồng nguyên liệu giấy'],
        correctIndex: 1,
        explanation: 'Rừng đặc dụng có chức năng chính là bảo tồn hệ sinh thái tự nhiên, nguồn gen sinh vật quý hiếm và phục vụ nghiên cứu, du lịch sinh thái.',
      },
      {
        question: 'Vai trò quan trọng nhất của rừng phòng hộ đầu nguồn và rừng ngập mặn ven biển là gì?',
        options: [
          'Cung cấp gỗ lớn xuất khẩu ồ ạt',
          'Điều tiết nguồn nước, chống xói mòn đất, ngăn lũ và bảo vệ đê biển',
          'Mở rộng diện tích nuôi trồng công nghiệp',
          'Thay thế hoàn toàn đất trồng lúa',
        ],
        correctIndex: 1,
        explanation: 'Rừng phòng hộ giúp giữ đất, giảm cường độ lũ quét ở thượng nguồn và chắn sóng, chống sạt lở bờ biển ở vùng ven biển.',
      },
      {
        question: 'Nguồn nguyên liệu gỗ chủ yếu phục vụ công nghiệp chế biến gỗ xuất khẩu hiện nay của nước ta đến từ đâu?',
        options: ['Khai thác rừng đặc dụng', 'Rừng trồng sản xuất và gỗ nhập khẩu hợp pháp', 'Chặt phá rừng tự nhiên đầu nguồn', 'Rừng phòng hộ ven biển'],
        correctIndex: 1,
        explanation: 'Việt Nam đóng cửa khai thác gỗ rừng tự nhiên, tập trung phát triển rừng trồng sản xuất có chứng chỉ bền vững để cung cấp nguyên liệu cho ngành gỗ.',
      },
    ],
  },
  {
    id: '08',
    category: 'nong-lam-thuy',
    topic: TOPIC_NAME,
    title: 'Thủy sản Việt Nam',
    region: 'Bờ biển 3.260 km, 4 ngư trường lớn & hệ thống sông hồ',
    shortDesc: 'Ngành kinh tế mũi nhọn với sản lượng khai thác và nuôi trồng tăng trưởng vượt bậc, đưa Việt Nam vào nhóm quốc gia xuất khẩu thủy sản hàng đầu thế giới.',
    keyTakeaway: 'Nuôi trồng thủy sản (tôm, cá tra) chiếm tỉ trọng ngày càng lớn; khai thác hướng mạnh ra xa bờ gắn với chống đánh bắt bất hợp pháp (IUU).',
    image: IMG_MARITIME,
    videoUrl: 'https://youtu.be/A41uoWGbpLE',
    knowledge: [
      {
        label: 'Tiềm năng tự nhiên phong phú',
        detail: 'Đường bờ biển dài 3.260 km, vùng biển rộng lớn có 4 ngư trường trọng điểm (Hải Phòng – Quảng Ninh, Hoàng Sa – Trường Sa, Khánh Hòa – Lâm Đồng – TP. Hồ Chí Minh, Cà Mau – An Giang) cùng nhiều đầm phá, sông ngòi.',
      },
      {
        label: 'Khai thác thủy sản xa bờ',
        detail: 'Đội tàu công suất lớn được hiện đại hóa giúp vươn khơi đánh bắt hiệu quả, bảo vệ nguồn lợi ven bờ và góp phần khẳng định chủ quyền biển đảo.',
      },
      {
        label: 'Nuôi trồng thủy sản công nghệ cao',
        detail: 'Phát triển mạnh nhất ở Đồng bằng sông Cửu Long (chiếm phần lớn sản lượng cá tra, tôm nước lợ cả nước) và vùng ven biển miền Trung, miền Bắc.',
      },
      {
        label: 'Chế biến và xuất khẩu bền vững',
        detail: 'Công nghiệp chế biến sâu nâng cao giá trị gia tăng; đáp ứng truy xuất nguồn gốc, chuẩn sinh thái và thực thi nghiêm quy định chống khai thác IUU.',
      },
    ],
    quiz: [
      {
        question: 'Vùng nào dẫn đầu cả nước về sản lượng thủy sản, đặc biệt là nuôi trồng cá tra và tôm?',
        options: ['Đồng bằng sông Hồng', 'Đồng bằng sông Cửu Long', 'Trung du và miền núi Bắc Bộ', 'Tây Nguyên'],
        correctIndex: 1,
        explanation: 'Đồng bằng sông Cửu Long có hệ thống sông rạch chằng chịt, bờ biển dài và diện tích mặt nước rộng lớn, chiếm trên 50% sản lượng thủy sản cả nước.',
      },
      {
        question: 'Định hướng quan trọng của hoạt động khai thác hải sản nước ta hiện nay là gì?',
        options: [
          'Đẩy mạnh đánh bắt tận diệt ở sát bờ',
          'Đẩy mạnh đánh bắt xa bờ, hiện đại hóa tàu thuyền và bảo vệ nguồn lợi thủy sản',
          'Ngừng hoàn toàn việc nuôi trồng thủy sản',
          'Chỉ khai thác bằng thuyền thủ công nhỏ',
        ],
        correctIndex: 1,
        explanation: 'Đánh bắt xa bờ có kiểm soát giúp giảm áp lực lên nguồn lợi ven bờ, nâng cao hiệu quả kinh tế và đáp ứng tiêu chuẩn xuất khẩu quốc tế.',
      },
      {
        question: 'Ngư trường nào sau đây là một trong 4 ngư trường trọng điểm của Việt Nam?',
        options: ['Ngư trường Cà Mau – An Giang', 'Hồ thủy điện Sơn La', 'Sông Hồng thượng lưu', 'Cao nguyên Đắk Lắk'],
        correctIndex: 0,
        explanation: 'Cà Mau – An Giang là một trong 4 ngư trường trọng điểm giàu nguồn lợi hải sản nhất của nước ta.',
      },
    ],
  },
  {
    id: '09',
    category: 'cong-nghiep',
    topic: TOPIC_NAME,
    title: 'Các nhân tố và cơ cấu ngành công nghiệp',
    region: 'Phân bố rộng, tập trung cao ở ĐBSH và Đông Nam Bộ',
    shortDesc: 'Công nghiệp là động lực thúc đẩy hiện đại hóa đất nước, chuyển dịch mạnh từ khai khoáng sang công nghiệp chế biến, chế tạo có giá trị gia tăng cao.',
    keyTakeaway: 'Cơ cấu công nghiệp ngày càng hiện đại: công nghiệp chế biến, chế tạo chiếm tỉ trọng lớn nhất nhờ nguồn lao động trẻ, vốn FDI và khoa học công nghệ.',
    image: IMG_INDUSTRY,
    videoUrl: 'https://youtu.be/w0VWagvrqgM',
    knowledge: [
      {
        label: 'Nhân tố tự nhiên tạo nền tảng',
        detail: 'Vị trí nằm gần tuyến hàng hải quốc tế, khoáng sản đa dạng (than, dầu khí, bô-xít, đá vôi), tiềm năng thủy điện, điện gió và điện mặt trời dồi dào.',
      },
      {
        label: 'Nhân tố kinh tế - xã hội giữ vai trò quyết định',
        detail: 'Lực lượng lao động đông, chi phí cạnh tranh; thu hút mạnh vốn đầu tư trực tiếp nước ngoài (FDI); cải thiện hạ tầng giao thông, khu công nghiệp và chính sách hội nhập.',
      },
      {
        label: 'Chuyển dịch cơ cấu theo nhóm ngành',
        detail: 'Giảm tỉ trọng công nghiệp khai khoáng; tăng nhanh tỉ trọng công nghiệp chế biến, chế tạo (điện tử, cơ khí, dệt may) và năng lượng sạch.',
      },
      {
        label: 'Chuyển dịch theo thành phần kinh tế',
        detail: 'Khu vực ngoài Nhà nước và khu vực có vốn đầu tư nước ngoài phát triển năng động, đóng góp phần lớn vào kim ngạch xuất khẩu hàng công nghiệp.',
      },
    ],
    quiz: [
      {
        question: 'Nhóm ngành công nghiệp nào hiện chiếm tỉ trọng lớn nhất trong cơ cấu giá trị sản xuất công nghiệp Việt Nam?',
        options: [
          'Công nghiệp khai khoáng',
          'Công nghiệp chế biến, chế tạo',
          'Cung cấp nước và xử lí rác thải',
          'Khai thác đá xây dựng',
        ],
        correctIndex: 1,
        explanation: 'Công nghiệp chế biến, chế tạo là trụ cột chủ lực, chiếm tỉ trọng áp đảo và tạo động lực tăng trưởng xuất khẩu của Việt Nam.',
      },
      {
        question: 'Nhân tố nào ngày càng giữ vai trò quyết định đối với việc nâng cao hàm lượng công nghệ trong công nghiệp?',
        options: [
          'Khoáng sản thô chưa qua chế biến',
          'Vốn đầu tư, khoa học công nghệ và nhân lực chất lượng cao',
          'Diện tích đất rừng tự nhiên',
          'Số lượng sông nhỏ ở miền núi',
        ],
        correctIndex: 1,
        explanation: 'Công nghệ hiện đại, vốn đầu tư và đội ngũ kĩ sư, công nhân lành nghề là chìa khóa giúp công nghiệp Việt Nam tham gia sâu vào chuỗi giá trị toàn cầu.',
      },
      {
        question: 'Hai khu vực có mức độ tập trung công nghiệp cao nhất cả nước là gì?',
        options: [
          'Tây Nguyên và Bắc Trung Bộ',
          'Đông Nam Bộ và Đồng bằng sông Hồng',
          'Trung du miền núi Bắc Bộ và Tây Nguyên',
          'Duyên hải Nam Trung Bộ và vùng núi Tây Bắc',
        ],
        correctIndex: 1,
        explanation: 'Đông Nam Bộ và Đồng bằng sông Hồng hội tụ ưu thế vượt trội về hạ tầng, cảng biển, sân bay, lao động và vốn FDI.',
      },
    ],
  },
  {
    id: '10',
    category: 'cong-nghiep',
    topic: TOPIC_NAME,
    title: 'Công nghiệp khai khoáng và năng lượng',
    region: 'Quảng Ninh, thềm lục địa phía Nam, Tây Bắc, Tây Nguyên, Nam Trung Bộ',
    shortDesc: 'Ngành năng lượng bảo đảm an ninh năng lượng quốc gia, đang chuyển dịch mạnh mẽ từ nhiệt điện hóa thạch sang thủy điện, điện gió và điện mặt trời.',
    keyTakeaway: 'Than tập trung ở Quảng Ninh, dầu khí ở thềm lục địa phía Nam; thủy điện lớn ở sông Đà; điện gió và điện mặt trời bứt phá tại Nam Trung Bộ và Tây Nguyên.',
    image: IMG_INDUSTRY,
    videoUrl: 'https://youtu.be/ndnaFD0NuAQ',
    knowledge: [
      {
        label: 'Khai thác than và khoáng sản kim loại',
        detail: 'Than đá tập trung chủ yếu ở Quảng Ninh phục vụ nhiệt điện và công nghiệp; bô-xít trữ lượng lớn ở Tây Nguyên; a-pa-tít ở Lào Cai; đá vôi phân bố rộng.',
      },
      {
        label: 'Khai thác dầu thô và khí tự nhiên',
        detail: 'Phân bố chủ yếu ở thềm lục địa phía Nam (các bể Cửu Long, Nam Côn Sơn, Mã Lai – Thổ Chu), cung cấp nhiên liệu cho các nhà máy điện khí và lọc hóa dầu.',
      },
      {
        label: 'Thủy điện và nhiệt điện',
        detail: 'Các nhà máy thủy điện công suất lớn như Sơn La, Hòa Bình, Lai Châu (sông Đà) và Yaly (Tây Nguyên) kết hợp hệ thống nhiệt điện than, khí ở cả ba miền.',
      },
      {
        label: 'Bứt phá năng lượng tái tạo',
        detail: 'Điện mặt trời và điện gió phát triển rất nhanh tại Duyên hải Nam Trung Bộ và Tây Nguyên (đặc biệt Khánh Hòa, Lâm Đồng, Gia Lai, Đắk Lắk) và ven biển ĐBSCL nhằm giảm phát thải khí nhà kính.',
      },
    ],
    quiz: [
      {
        question: 'Bể than đá có trữ lượng lớn nhất và chất lượng tốt nhất nước ta nằm ở tỉnh nào?',
        options: ['Quảng Ninh', 'Cà Mau', 'Đồng Tháp', 'Gia Lai'],
        correctIndex: 0,
        explanation: 'Quảng Ninh tập trung hơn 90% trữ lượng than an-tra-xit của Việt Nam.',
      },
      {
        question: 'Nhà máy thủy điện có công suất lớn nhất Việt Nam và Đông Nam Á hiện nay là nhà máy nào?',
        options: ['Thủy điện Thác Bà', 'Thủy điện Sơn La', 'Thủy điện Trị An', 'Thủy điện Đa Nhim'],
        correctIndex: 1,
        explanation: 'Thủy điện Sơn La trên sông Đà có công suất thiết kế 2.400 MW, lớn nhất Việt Nam và khu vực Đông Nam Á.',
      },
      {
        question: 'Khu vực nào có điều kiện tự nhiên thuận lợi bậc nhất để phát triển điện mặt trời và điện gió?',
        options: [
          'Duyên hải Nam Trung Bộ và Tây Nguyên',
          'Vùng núi cao biên giới phía Bắc',
          'Vùng trũng Đồng bằng sông Hồng',
          'Các thung lũng khuất gió Tây Bắc',
        ],
        correctIndex: 0,
        explanation: 'Duyên hải Nam Trung Bộ và Tây Nguyên (đặc biệt Khánh Hòa, Lâm Đồng) có số giờ nắng cao và tốc độ gió ổn định quanh năm.',
      },
    ],
  },
  {
    id: '11',
    category: 'cong-nghiep',
    topic: TOPIC_NAME,
    title: 'Công nghiệp chế biến, chế tạo',
    region: 'Bắc Ninh, Thái Nguyên, Hải Phòng, Hà Nội, TP.HCM, Đồng Nai',
    shortDesc: 'Ngành trụ cột tạo ra nguồn hàng xuất khẩu chủ lực gồm điện tử – máy vi tính, dệt may – giày dép và chế biến thực phẩm, đồ uống.',
    keyTakeaway: 'Sản xuất sản phẩm điện tử dẫn đầu kim ngạch xuất khẩu; công nghiệp chế biến thực phẩm tận dụng nguồn nông thủy sản phong phú tại chỗ.',
    image: IMG_INDUSTRY,
    videoUrl: 'https://youtu.be/Jvn0k4kFdf0',
    knowledge: [
      {
        label: 'Sản xuất sản phẩm điện tử, máy vi tính',
        detail: 'Tăng trưởng bứt phá nhờ các tập đoàn công nghệ lớn đầu tư tại Bắc Ninh, Thái Nguyên, Hải Phòng, Hà Nội và TP.HCM; chiếm tỉ trọng lớn nhất trong kim ngạch xuất khẩu cả nước.',
      },
      {
        label: 'Công nghiệp dệt may và da giày',
        detail: 'Phát huy ưu thế nguồn lao động khéo léo, tạo hàng triệu việc làm và đưa Việt Nam vào nhóm các nước xuất khẩu dệt may, giày dép hàng đầu thế giới.',
      },
      {
        label: 'Công nghiệp chế biến thực phẩm và đồ uống',
        detail: 'Phân bố rộng khắp gắn với vùng nguyên liệu nông, lâm, thủy sản (xay xát gạo, chế biến thủy sản, cà phê, sữa, đường) và các trung tâm tiêu thụ đô thị.',
      },
      {
        label: 'Cơ khí, ô tô và công nghiệp hỗ trợ',
        detail: 'Từng bước nâng cao tỉ lệ nội địa hóa trong sản xuất lắp ráp ô tô (Đà Nẵng, Hải Phòng, Ninh Bình), thiết bị điện và linh kiện chính xác.',
      },
    ],
    quiz: [
      {
        question: 'Nhóm sản phẩm nào hiện đứng đầu về kim ngạch xuất khẩu của Việt Nam?',
        options: [
          'Than đá và quặng sắt thô',
          'Điện thoại, máy vi tính và linh kiện điện tử',
          'Muối biển và cát xây dựng',
          'Gỗ tròn chưa qua sơ chế',
        ],
        correctIndex: 1,
        explanation: 'Nhờ thu hút mạnh các dự án FDI công nghệ cao, nhóm hàng điện tử, máy vi tính và điện thoại giữ vị trí số một về giá trị xuất khẩu.',
      },
      {
        question: 'Nhân tố trực tiếp giúp công nghiệp chế biến thực phẩm phân bố rộng khắp ở nhiều tỉnh, thành phố là gì?',
        options: [
          'Nguồn nguyên liệu nông, lâm, thủy sản phong phú và thị trường tiêu thụ lớn',
          'Trữ lượng dầu mỏ ngoài khơi',
          'Độ cao địa hình núi đá vôi',
          'Lượng tuyết rơi mùa đông',
        ],
        correctIndex: 0,
        explanation: 'Công nghiệp chế biến thực phẩm gắn chặt với nguồn nguyên liệu nông sản tại chỗ và nhu cầu thiết yếu hằng ngày của dân cư.',
      },
      {
        question: 'Để nâng cao giá trị gia tăng cho ngành dệt may và điện tử, Việt Nam cần chú trọng phát triển lĩnh vực nào?',
        options: [
          'Tăng xuất khẩu nguyên liệu thô',
          'Công nghiệp hỗ trợ, thiết kế mẫu mã và nâng tỉ lệ nội địa hóa',
          'Giảm ứng dụng tự động hóa',
          'Chỉ gia công thủ công quy mô hộ gia đình',
        ],
        correctIndex: 1,
        explanation: 'Phát triển công nghiệp hỗ trợ giúp chủ động nguồn nguyên phụ liệu, linh kiện trong nước và giữ lại nhiều giá trị gia tăng hơn.',
      },
    ],
  },
  {
    id: '12',
    category: 'cong-nghiep',
    topic: TOPIC_NAME,
    title: 'Các trung tâm công nghiệp lớn',
    region: 'TP.HCM, Hà Nội, Hải Phòng, Đồng Nai, Bắc Ninh, Đà Nẵng, Cần Thơ',
    shortDesc: 'Hệ thống trung tâm công nghiệp và khu công nghiệp phân bố gắn với các đầu mối giao thông, cảng biển và đô thị lớn, hướng tới mô hình khu công nghiệp sinh thái.',
    keyTakeaway: 'TP. Hồ Chí Minh và Hà Nội là hai trung tâm công nghiệp quy mô lớn nhất; xu hướng mới là phát triển khu công nghiệp xanh, công nghệ cao.',
    image: IMG_INDUSTRY,
    videoUrl: 'https://youtu.be/szni50ymo8w',
    knowledge: [
      {
        label: 'Hai trung tâm công nghiệp lớn nhất cả nước',
        detail: 'TP. Hồ Chí Minh và Hà Nội có cơ cấu ngành rất đa dạng: công nghệ thông tin, điện tử, cơ khí chính xác, dệt may, chế biến thực phẩm và dược phẩm.',
      },
      {
        label: 'Các trung tâm công nghiệp năng động ở phía Bắc và phía Nam',
        detail: 'Phía Bắc nổi bật với Hải Phòng, Bắc Ninh, Thái Nguyên, Phú Thọ, Quảng Ninh; phía Nam phát triển mạnh chuỗi công nghiệp TP. Hồ Chí Minh, Đồng Nai và Tây Ninh.',
      },
      {
        label: 'Các trung tâm công nghiệp miền Trung và ĐBSCL',
        detail: 'Đà Nẵng, Dung Quất (Quảng Ngãi), Nghi Sơn (Thanh Hóa), Vũng Áng (Hà Tĩnh) và Cần Thơ đóng vai trò hạt nhân lan tỏa công nghiệp cho từng vùng.',
      },
      {
        label: 'Chuyển đổi sang khu công nghiệp xanh – sinh thái',
        detail: 'Ứng dụng năng lượng mặt trời áp mái, tuần hoàn nước thải, giảm phát thải các-bon để đáp ứng tiêu chuẩn xanh của thị trường quốc tế.',
      },
    ],
    quiz: [
      {
        question: 'Hai trung tâm công nghiệp có quy mô lớn nhất và cơ cấu ngành đa dạng nhất nước ta là đâu?',
        options: ['Đà Nẵng và Cần Thơ', 'Hà Nội và TP. Hồ Chí Minh', 'Nghệ An và Gia Lai', 'Phú Thọ và Quảng Ninh'],
        correctIndex: 1,
        explanation: 'Hà Nội và TP. Hồ Chí Minh là hai cực tăng trưởng công nghiệp hàng đầu nhờ thị trường lớn, nhân lực trình độ cao và hạ tầng đồng bộ.',
      },
      {
        question: 'Các trung tâm công nghiệp như Bắc Ninh, Thái Nguyên, Hải Phòng nổi bật nhất về ngành nào hiện nay?',
        options: [
          'Khai thác dầu thô ngoài khơi',
          'Sản xuất điện tử, linh kiện và thiết bị công nghệ cao',
          'Sản xuất đường mía thủ công',
          'Khai thác bô-xít',
        ],
        correctIndex: 1,
        explanation: 'Khu vực này là cứ điểm sản xuất điện thoại, linh kiện điện tử và công nghiệp công nghệ cao lớn của miền Bắc.',
      },
      {
        question: 'Mục tiêu chính của việc xây dựng mô hình khu công nghiệp sinh thái là gì?',
        options: [
          'Sử dụng tối đa nhiên liệu hóa thạch',
          'Tiết kiệm tài nguyên, tuần hoàn chất thải và giảm tác động xấu tới môi trường',
          'Tách biệt hoàn toàn với hệ thống giao thông',
          'Chỉ đặt nhà máy ngay khu dân cư đông đúc',
        ],
        correctIndex: 1,
        explanation: 'Khu công nghiệp sinh thái kết nối doanh nghiệp để tái sử dụng năng lượng, nước và phụ phẩm, giảm phát thải và nâng cao sức cạnh tranh xanh.',
      },
    ],
  },
  {
    id: '13',
    category: 'dich-vu',
    topic: TOPIC_NAME,
    title: 'Giao thông vận tải Việt Nam',
    region: 'Trục Bắc – Nam, mạng lưới đường bộ, sắt, biển và hàng không',
    shortDesc: 'Mạng lưới giao thông đủ các loại hình đang được đầu tư hiện đại hóa mạnh mẽ với cao tốc Bắc – Nam, cảng biển nước sâu và các cảng hàng không quốc tế.',
    keyTakeaway: 'Đường bộ vận chuyển khối lượng lớn nhất; đường biển giữ vai trò chủ lực trong xuất nhập khẩu; trục xương sống là Quốc lộ 1 và cao tốc Bắc – Nam.',
    image: IMG_SERVICE,
    videoUrl: 'https://youtu.be/NL3CR0cyjTk',
    knowledge: [
      {
        label: 'Đường bộ — mạng lưới phủ khắp toàn quốc',
        detail: 'Đảm nhận tỉ trọng lớn nhất về vận chuyển hành khách và hàng hóa nội địa; nổi bật là Quốc lộ 1, đường Hồ Chí Minh và tuyến cao tốc Bắc – Nam phía Đông đang hoàn thiện.',
      },
      {
        label: 'Đường sắt và đường thủy nội địa',
        detail: 'Tuyến đường sắt Thống Nhất (Hà Nội – TP.HCM) dài 1.726 km kết nối Bắc – Nam; đường thủy nội địa phát triển mạnh nhất ở hệ thống sông Hồng – Thái Bình và sông Cửu Long.',
      },
      {
        label: 'Đường biển — cửa ngõ giao thương quốc tế',
        detail: 'Đảm nhận phần lớn khối lượng hàng hóa xuất nhập khẩu; các cụm cảng cửa ngõ lớn gồm Hải Phòng (Lạch Huyện), Đà Nẵng, cảng Quy Nhơn (Gia Lai) và TP.HCM (Cái Mép – Thị Vải).',
      },
      {
        label: 'Đường hàng không hiện đại hóa nhanh',
        detail: 'Mạng lưới sân bay kết nối trong nước và quốc tế với các đầu mối lớn như Nội Bài, Tân Sơn Nhất, Đà Nẵng và dự án Cảng hàng không quốc tế Long Thành.',
      },
    ],
    quiz: [
      {
        question: 'Loại hình giao thông nào đảm nhận khối lượng vận chuyển hàng hóa và hành khách nội địa lớn nhất nước ta?',
        options: ['Đường sắt', 'Đường ô tô (đường bộ)', 'Đường hàng không', 'Đường ống'],
        correctIndex: 1,
        explanation: 'Đường bộ có mạng lưới phủ khắp và tính cơ động cao, đảm nhận tỉ trọng lớn nhất trong vận tải nội địa.',
      },
      {
        question: 'Loại hình vận tải giữ vai trò chủ lực trong vận chuyển hàng hóa xuất nhập khẩu đường dài của Việt Nam là gì?',
        options: ['Đường biển', 'Đường sông nội địa', 'Đường sắt đô thị', 'Xe khách liên tỉnh'],
        correctIndex: 0,
        explanation: 'Đường biển có khả năng chở khối lượng hàng hóa cực lớn với chi phí thấp, kết nối trực tiếp các cảng nước sâu Việt Nam với thị trường thế giới.',
      },
      {
        question: 'Hai đầu mối giao thông vận tải lớn nhất cả nước là những thành phố nào?',
        options: ['Huế và Khánh Hòa', 'Hà Nội và Thành phố Hồ Chí Minh', 'Cần Thơ và Đắk Lắk', 'Nghệ An và Lào Cai'],
        correctIndex: 1,
        explanation: 'Hà Nội và TP. Hồ Chí Minh là hai đầu mối hội tụ đầy đủ đường bộ, đường sắt, đường hàng không và kết nối trực tiếp các cụm cảng biển lớn.',
      },
    ],
  },
  {
    id: '14',
    category: 'dich-vu',
    topic: TOPIC_NAME,
    title: 'Bưu chính viễn thông và chuyển đổi số',
    region: 'Phủ sóng toàn quốc — hạ tầng số, 4G/5G và vệ tinh',
    shortDesc: 'Ngành phát triển với tốc độ rất nhanh, chuyển từ dịch vụ truyền thống sang hạ tầng viễn thông băng rộng, điện toán đám mây và dịch vụ số toàn diện.',
    keyTakeaway: 'Mạng di động 4G/5G, cáp quang và vệ tinh VINASAT tạo nền tảng cho kinh tế số, thương mại điện tử và dịch vụ công trực tuyến.',
    image: IMG_SERVICE,
    videoUrl: 'https://youtu.be/6ZqFKa2Nzwc',
    knowledge: [
      {
        label: 'Dịch vụ bưu chính hiện đại gắn với thương mại điện tử',
        detail: 'Mạng lưới bưu cục phủ đến cấp xã; chuyển phát nhanh, kho vận thông minh và logistics thương mại điện tử tăng trưởng mạnh mẽ.',
      },
      {
        label: 'Hạ tầng viễn thông rộng khắp',
        detail: 'Tỉ lệ người sử dụng internet và điện thoại thông minh thuộc nhóm cao trong khu vực; mạng cáp quang, 4G phủ khắp đất liền, vùng sâu và hải đảo, mở rộng thương mại hóa 5G.',
      },
      {
        label: 'Kết nối quốc tế và vệ tinh viễn thông',
        detail: 'Hệ thống cáp quang biển quốc tế cùng hai vệ tinh VINASAT-1 và VINASAT-2 nâng cao năng lực truyền dẫn, dự báo thiên tai và thông tin biển đảo.',
      },
      {
        label: 'Động lực chuyển đổi số quốc gia',
        detail: 'Hạ tầng số hỗ trợ thanh toán không dùng tiền mặt, học tập trực tuyến, y tế từ xa, nông nghiệp thông minh và quản trị đô thị hiện đại.',
      },
    ],
    quiz: [
      {
        question: 'Ngành bưu chính nước ta hiện nay tăng trưởng mạnh chủ yếu nhờ gắn liền với hoạt động nào?',
        options: [
          'Gửi thư tay truyền thống',
          'Thương mại điện tử và dịch vụ chuyển phát nhanh',
          'Khai thác than đá',
          'Đánh bắt cá ven bờ',
        ],
        correctIndex: 1,
        explanation: 'Sự bùng nổ của mua sắm trực tuyến thúc đẩy mạnh dịch vụ chuyển phát nhanh, logistics và kho vận thông minh.',
      },
      {
        question: 'Việc phóng và vận hành các vệ tinh VINASAT mang lại lợi ích nổi bật nào?',
        options: [
          'Thay thế hoàn toàn đường bộ',
          'Mở rộng phủ sóng viễn thông tới vùng sâu, miền núi và hải đảo',
          'Tăng lượng mưa mùa khô',
          'Thay thế các cảng biển nước sâu',
        ],
        correctIndex: 1,
        explanation: 'Vệ tinh viễn thông giúp truyền dẫn tín hiệu ổn định tới vùng núi hiểm trở và vùng biển đảo nơi khó kéo cáp mặt đất.',
      },
      {
        question: 'Lĩnh vực nào sau đây là biểu hiện rõ nét của chuyển đổi số trong đời sống hằng ngày?',
        options: [
          'Thanh toán không dùng tiền mặt và dịch vụ công trực tuyến',
          'Ghi chép sổ sách hoàn toàn bằng tay',
          'Ngừng sử dụng internet băng rộng',
          'Thu hẹp mạng lưới trạm phát sóng di động',
        ],
        correctIndex: 0,
        explanation: 'Thanh toán điện tử, cổng dịch vụ công trực tuyến và giáo dục số giúp tiết kiệm thời gian, minh bạch và nâng cao năng suất xã hội.',
      },
    ],
  },
  {
    id: '15',
    category: 'dich-vu',
    topic: TOPIC_NAME,
    title: 'Thương mại nội địa và xuất nhập khẩu',
    region: 'Thị trường trong nước & hội nhập toàn cầu (FTA)',
    shortDesc: 'Nội thương sôi động với hệ thống siêu thị, chợ và thương mại điện tử; ngoại thương bứt phá với quy mô xuất nhập khẩu thuộc nhóm lớn trên thế giới.',
    keyTakeaway: 'Việt Nam duy trì xuất siêu nhiều năm liên tiếp; mặt hàng xuất khẩu chủ lực là công nghiệp chế biến, nông – thủy sản; đối tác lớn là Hoa Kỳ, Trung Quốc, EU, ASEAN.',
    image: IMG_SERVICE,
    videoUrl: 'https://youtu.be/Y4asXerwt0M',
    knowledge: [
      {
        label: 'Nội thương phát triển đa dạng, hiện đại',
        detail: 'Tổng mức bán lẻ hàng hóa tăng nhanh nhờ thu nhập cải thiện; kết hợp hài hòa giữa chợ truyền thống, siêu thị, trung tâm thương mại và sàn thương mại điện tử.',
      },
      {
        label: 'Quy mô và cán cân xuất nhập khẩu',
        detail: 'Tổng kim ngạch xuất nhập khẩu vượt 700 tỉ USD; cán cân thương mại chuyển sang xuất siêu bền vững trong những năm gần đây.',
      },
      {
        label: 'Cơ cấu hàng xuất khẩu và nhập khẩu',
        detail: 'Xuất khẩu chủ yếu là điện tử, máy móc, dệt may, giày dép, đồ gỗ, gạo, cà phê, thủy sản; nhập khẩu chủ yếu là máy móc thiết bị, linh kiện và nguyên phụ liệu phục vụ sản xuất.',
      },
      {
        label: 'Đa dạng hóa thị trường qua các hiệp định FTA',
        detail: 'Tham gia nhiều hiệp định thương mại tự do thế hệ mới (CPTPP, EVFTA, RCEP) giúp mở rộng thị trường xuất khẩu sang Hoa Kỳ, EU, Nhật Bản, Hàn Quốc, Trung Quốc và ASEAN.',
      },
    ],
    quiz: [
      {
        question: 'Cơ cấu hàng nhập khẩu của Việt Nam hiện nay chiếm tỉ trọng lớn nhất là nhóm nào?',
        options: [
          'Hàng tiêu dùng xa xỉ',
          'Máy móc, thiết bị, linh kiện và nguyên vật liệu phục vụ sản xuất',
          'Gạo và cà phê thô',
          'Đồ thủ công mĩ nghệ',
        ],
        correctIndex: 1,
        explanation: 'Việt Nam nhập khẩu chủ yếu tư liệu sản xuất (máy móc, linh kiện điện tử, nguyên phụ liệu) để phục vụ các ngành công nghiệp chế biến và xuất khẩu.',
      },
      {
        question: 'Ý nghĩa nổi bật khi Việt Nam tham gia các hiệp định thương mại tự do (EVFTA, CPTPP, RCEP) là gì?',
        options: [
          'Thu hẹp thị trường tiêu thụ hàng hóa',
          'Mở rộng thị trường xuất khẩu, hưởng ưu đãi thuế quan và thu hút đầu tư',
          'Ngừng trao đổi thương mại với khu vực ASEAN',
          'Tăng thuế nhập khẩu máy móc công nghệ cao',
        ],
        correctIndex: 1,
        explanation: 'Các hiệp định FTA cắt giảm thuế quan, tạo cơ hội cho hàng hóa Việt Nam tiếp cận các thị trường lớn và thúc đẩy nâng chuẩn chất lượng sản phẩm.',
      },
      {
        question: 'Khu vực nào có hoạt động nội thương và tổng mức bán lẻ sôi động nhất cả nước?',
        options: [
          'Đông Nam Bộ và Đồng bằng sông Hồng',
          'Vùng núi cao Tây Bắc',
          'Các đặc khu biển đảo xa bờ',
          'Vùng sâu phía Tây Bắc Trung Bộ',
        ],
        correctIndex: 0,
        explanation: 'Đông Nam Bộ (trung tâm TP.HCM) và Đồng bằng sông Hồng (trung tâm Hà Nội) có dân số đông, thu nhập cao và hạ tầng thương mại phát triển nhất.',
      },
    ],
  },
  {
    id: '16',
    category: 'dich-vu',
    topic: TOPIC_NAME,
    title: 'Du lịch Việt Nam',
    region: 'Di sản UNESCO, biển đảo & trung tâm du lịch cả nước',
    shortDesc: 'Du lịch là ngành kinh tế mũi nhọn dựa trên tài nguyên thiên nhiên kì thú và kho tàng di sản văn hóa – lịch sử giàu bản sắc.',
    keyTakeaway: 'Tài nguyên đa dạng gồm di sản thiên nhiên (Vịnh Hạ Long, Phong Nha – Kẻ Bàng) và văn hóa (Huế, Hội An, Mỹ Sơn, Tràng An); hướng tới du lịch xanh, bền vững.',
    image: IMG_SERVICE,
    videoUrl: 'https://youtu.be/nae-7rrvK_8',
    knowledge: [
      {
        label: 'Tài nguyên du lịch tự nhiên đặc sắc',
        detail: 'Hơn 3.260 km bờ biển với nhiều bãi tắm đẹp (đảo Phú Quốc – An Giang, vịnh Nha Trang – Khánh Hòa, Đà Nẵng, vịnh Quy Nhơn – Gia Lai), hệ thống hang động kì vĩ (Sơn Đoòng, Phong Nha – Quảng Trị), Vịnh Hạ Long (Quảng Ninh) và các vườn quốc gia.',
      },
      {
        label: 'Tài nguyên du lịch văn hóa giàu bản sắc',
        detail: 'Nhiều di sản thế giới UNESCO (Hoàng thành Thăng Long, Tràng An, Cố đô Huế, Phố cổ Hội An, Thánh địa Mỹ Sơn), văn hóa cồng chiêng, nhã nhạc, lễ hội và ẩm thực nổi tiếng.',
      },
      {
        label: 'Các trung tâm và loại hình du lịch chính',
        detail: 'Các trung tâm lớn: Hà Nội, TP.HCM, Quảng Ninh, Đà Nẵng, Khánh Hòa, Huế, Cần Thơ, An Giang; phát triển đa dạng du lịch biển đảo, văn hóa, sinh thái, cộng đồng và MICE.',
      },
      {
        label: 'Hướng phát triển du lịch xanh và thông minh',
        detail: 'Nâng cao chất lượng dịch vụ, bảo tồn cảnh quan – di sản, giảm rác thải nhựa và ứng dụng công nghệ số trong quảng bá, đặt dịch vụ.',
      },
    ],
    quiz: [
      {
        question: 'Địa danh nào sau đây là Di sản hỗn hợp Văn hóa và Thiên nhiên thế giới của Việt Nam?',
        options: ['Phố cổ Hội An', 'Quần thể danh thắng Tràng An (Ninh Bình)', 'Vườn quốc gia Phú Quốc', 'Hồ Ba Bể'],
        correctIndex: 1,
        explanation: 'Quần thể danh thắng Tràng An được UNESCO ghi danh là Di sản hỗn hợp Văn hóa và Thiên nhiên thế giới đầu tiên của Việt Nam và Đông Nam Á.',
      },
      {
        question: 'Loại hình du lịch nào gắn với trải nghiệm văn hóa bản địa và mang lại thu nhập trực tiếp cho người dân miền núi?',
        options: ['Du lịch cộng đồng – sinh thái', 'Du lịch tàu biển hạng sang', 'Du lịch hội nghị quốc tế', 'Du lịch mua sắm miễn thuế'],
        correctIndex: 0,
        explanation: 'Du lịch cộng đồng giúp du khách khám phá đời sống văn hóa bản địa, đồng thời tạo sinh kế bền vững cho đồng bào vùng cao.',
      },
      {
        question: 'Biện pháp nào quan trọng nhất để phát triển du lịch bền vững?',
        options: [
          'Khai thác tối đa cảnh quan không cần quy hoạch',
          'Kết hợp phát triển dịch vụ chất lượng cao với bảo vệ môi trường và bảo tồn di sản',
          'Chỉ tập trung vào một mùa duy nhất trong năm',
          'Thay thế toàn bộ kiến trúc cổ bằng nhà cao tầng',
        ],
        correctIndex: 1,
        explanation: 'Du lịch bền vững phải giữ gìn tài nguyên thiên nhiên và giá trị văn hóa gốc để tiếp tục thu hút du khách lâu dài.',
      },
    ],
  },
  {
    id: '17',
    category: 'vung-kinh-te',
    topic: TOPIC_NAME,
    title: 'Trung du và miền núi phía Bắc: Tự nhiên & Dân cư',
    region: '9 tỉnh phía Bắc — địa hình núi cao, giàu khoáng sản & thủy năng',
    shortDesc: 'Vùng Trung du và miền núi phía Bắc có diện tích rộng lớn, địa hình núi cao hùng vĩ, giàu khoáng sản và thủy năng hàng đầu cả nước, nơi hội tụ nhiều dân tộc anh em.',
    keyTakeaway: 'Trung du và miền núi phía Bắc gồm Đông Bắc và Tây Bắc; giàu khoáng sản, trữ năng thủy điện lớn nhất nước, có mùa đông lạnh; dân cư đa dạng văn hóa các dân tộc thiểu số.',
    image: IMG_HIGHLANDS,
    videoUrl: 'https://youtu.be/_CObNccwA5o',
    knowledge: [
      {
        label: 'Vị trí chiến lược và phạm vi rộng lớn',
        detail: 'Chiếm khoảng 28% diện tích cả nước (gồm 9 tỉnh: Cao Bằng, Lạng Sơn, Tuyên Quang, Lào Cai, Điện Biên, Lai Châu, Sơn La, Thái Nguyên, Phú Thọ), giáp Trung Quốc và Lào, có nhiều cửa khẩu quốc tế quan trọng và liền kề Đồng bằng sông Hồng.',
      },
      {
        label: 'Phân hóa địa hình Đông Bắc và Tây Bắc',
        detail: 'Tây Bắc có núi cao hiểm trở (dãy Hoàng Liên Sơn, đỉnh Phan-xi-păng) và cao nguyên đá vôi; Đông Bắc có các cánh cung núi trung bình, đồi bát úp và địa hình các-xtơ.',
      },
      {
        label: 'Giàu khoáng sản, thủy năng và khí hậu có mùa đông lạnh',
        detail: 'Khoáng sản phong phú nhất nước (sắt, đồng, a-pa-tít, đất hiếm); hệ thống sông Đà có trữ năng thủy điện lớn nhất; mùa đông lạnh tạo lợi thế cây cận nhiệt, ôn đới.',
      },
      {
        label: 'Dân cư đa dân tộc và hạ tầng đang khởi sắc',
        detail: 'Tập trung nhiều dân tộc như Tày, Nùng, Thái, Mường, Mông, Dao... với bản sắc văn hóa đặc sắc; mạng lưới cao tốc kết nối vùng với Hà Nội ngày càng hoàn thiện.',
      },
    ],
    quiz: [
      {
        question: 'Đặc điểm nổi bật về vị trí và phạm vi lãnh thổ của vùng Trung du và miền núi phía Bắc là gì?',
        options: [
          'Chỉ gồm các đồng bằng ven biển',
          'Gồm 9 tỉnh phía Bắc có diện tích rộng lớn, giáp cả Trung Quốc và Lào',
          'Không có đường biên giới trên bộ',
          'Nằm hoàn toàn ở phía Nam vĩ tuyến 16',
        ],
        correctIndex: 1,
        explanation: 'Trung du và miền núi phía Bắc gồm 9 tỉnh (Cao Bằng, Lạng Sơn, Tuyên Quang, Lào Cai, Điện Biên, Lai Châu, Sơn La, Thái Nguyên, Phú Thọ) với diện tích trên 92 nghìn km², giáp Trung Quốc và Lào.',
      },
      {
        question: 'Sông nào mang lại nguồn trữ năng thủy điện lớn nhất cho vùng Tây Bắc và cả nước?',
        options: ['Sông Đà', 'Sông Tiền', 'Sông Thu Bồn', 'Sông Đồng Nai'],
        correctIndex: 0,
        explanation: 'Sông Đà chảy qua địa hình núi cao dốc, lưu lượng nước lớn, tập trung chuỗi nhà máy thủy điện lớn như Sơn La, Hòa Bình, Lai Châu.',
      },
      {
        question: 'Khó khăn tự nhiên chủ yếu đối với giao thông và sản xuất ở Trung du và miền núi phía Bắc là gì?',
        options: [
          'Xâm nhập mặn quanh năm',
          'Địa hình chia cắt mạnh, sạt lở đất, lũ quét và rét đậm rét hại',
          'Thiếu hoàn toàn khoáng sản',
          'Khí hậu nóng khô không có mưa',
        ],
        correctIndex: 1,
        explanation: 'Địa hình dốc, chia cắt kết hợp mưa lớn dễ gây lũ quét, sạt lở đất; mùa đông có thể xảy ra rét hại và sương muối ảnh hưởng cây trồng, vật nuôi.',
      },
    ],
  },
  {
    id: '18',
    category: 'vung-kinh-te',
    topic: TOPIC_NAME,
    title: 'Trung du và miền núi phía Bắc: Kinh tế trọng tâm',
    region: 'Thái Nguyên, Phú Thọ, Sơn La, Lào Cai, Tuyên Quang, Lạng Sơn...',
    shortDesc: 'Vùng Trung du và miền núi phía Bắc phát triển nổi bật công nghiệp thủy điện, khai khoáng – luyện kim, công nghiệp điện tử (Thái Nguyên, Phú Thọ), chè, cây ăn quả và du lịch núi cao.',
    keyTakeaway: 'Thế mạnh hàng đầu của Trung du và miền núi phía Bắc: thủy điện, khai khoáng – chế biến, trồng chè lớn nhất nước, chăn nuôi đại gia súc và du lịch sinh thái – văn hóa vùng cao.',
    image: IMG_AGRI,
    videoUrl: 'https://youtu.be/g62AK-rUzmQ',
    knowledge: [
      {
        label: 'Công nghiệp năng lượng, khai khoáng và điện tử',
        detail: 'Trung tâm thủy điện lớn nhất cả nước (Sơn La, Hòa Bình, Lai Châu, Tuyên Quang); khai khoáng luyện kim, hóa chất (Thái Nguyên, Lào Cai); công nghiệp điện tử, ô tô phát triển mạnh tại Thái Nguyên và Phú Thọ.',
      },
      {
        label: 'Vùng trồng chè và cây ăn quả lớn hàng đầu',
        detail: 'Dẫn đầu cả nước về diện tích và sản lượng chè (Thái Nguyên, Phú Thọ, Tuyên Quang, Lào Cai); nổi tiếng với mận, xoài, nhãn Sơn La, cam Tuyên Quang, hồi Lạng Sơn và cây dược liệu.',
      },
      {
        label: 'Chăn nuôi gia súc lớn và lâm nghiệp',
        detail: 'Chiếm tỉ trọng cao về đàn trâu và phát triển mạnh bò sữa (cao nguyên Mộc Châu – Sơn La), bò thịt, lợn; trồng rừng đầu nguồn gắn với chế biến gỗ và lâm sản.',
      },
      {
        label: 'Kinh tế cửa khẩu và du lịch đặc sắc',
        detail: 'Hoạt động thương mại biên giới sôi động qua cửa khẩu Hữu Nghị (Lạng Sơn), Lào Cai; du lịch phát triển mạnh tại khu du lịch Sa Pa (Lào Cai), Cao nguyên đá Đồng Văn (Tuyên Quang), Mộc Châu (Sơn La), Điện Biên và Khu di tích Đền Hùng (Phú Thọ).',
      },
    ],
    quiz: [
      {
        question: 'Loại cây công nghiệp nào giúp Trung du và miền núi phía Bắc giữ vị trí đứng đầu cả nước?',
        options: ['Cao su', 'Chè', 'Hồ tiêu', 'Điều'],
        correctIndex: 1,
        explanation: 'Nhờ đất feralit đồi núi và khí hậu có mùa đông lạnh, Trung du và miền núi phía Bắc là vùng trồng chè lớn nhất Việt Nam.',
      },
      {
        question: 'Hai địa phương trong vùng nổi lên mạnh mẽ về công nghiệp sản xuất điện tử, linh kiện và chế tạo hiện nay là đâu?',
        options: ['Lai Châu và Điện Biên', 'Thái Nguyên và Phú Thọ', 'Cao Bằng và Lạng Sơn', 'Tuyên Quang và Sơn La'],
        correctIndex: 1,
        explanation: 'Nhờ vị trí giáp Đồng bằng sông Hồng và thu hút vốn FDI lớn, Thái Nguyên và Phú Thọ trở thành cứ điểm công nghiệp điện tử, chế tạo quan trọng của vùng.',
      },
      {
        question: 'Cao nguyên Mộc Châu (Sơn La) nổi tiếng cả nước với sản phẩm nông nghiệp đặc trưng nào?',
        options: ['Nuôi cá tra xuất khẩu', 'Chăn nuôi bò sữa và trồng chè, cây ăn quả ôn đới', 'Trồng dừa và mía đường', 'Khai thác muối biển'],
        correctIndex: 1,
        explanation: 'Mộc Châu có khí hậu mát mẻ và đồng cỏ thuận lợi cho chăn nuôi bò sữa quy mô lớn, trồng chè và du lịch nông nghiệp.',
      },
    ],
  },
  {
    id: '19',
    category: 'vung-kinh-te',
    topic: TOPIC_NAME,
    title: 'Đồng bằng sông Hồng: Vị trí, Dân cư & Đô thị',
    region: '6 tỉnh, thành phố — trung tâm Thủ đô Hà Nội & Hải Phòng',
    shortDesc: 'Cái nôi văn minh lúa nước lâu đời, có vị trí chiến lược nối đất liền với vịnh Bắc Bộ, mật độ dân số cao nhất và nguồn nhân lực trình độ cao hàng đầu cả nước.',
    keyTakeaway: 'Mật độ dân số cao nhất cả nước; Hà Nội là trung tâm chính trị – văn hóa – khoa học, Hải Phòng và Quảng Ninh là cửa ngõ biển năng động.',
    image: IMG_SOCIETY,
    videoUrl: 'https://youtu.be/-usjNZHU2y4',
    knowledge: [
      {
        label: 'Vị trí cầu nối và cửa ngõ hướng biển',
        detail: 'Tiếp giáp Trung du miền núi Bắc Bộ, Bắc Trung Bộ và vịnh Bắc Bộ; kết nối thuận lợi bằng cao tốc, đường sắt, cảng biển Hải Phòng, Quảng Ninh và sân bay Nội Bài.',
      },
      {
        label: 'Địa hình bằng phẳng và tài nguyên đa dạng',
        detail: 'Đất phù sa màu mỡ do hệ thống sông Hồng – Thái Bình bồi đắp; có mùa đông lạnh tạo vụ đông đặc trưng; ven biển giàu tài nguyên du lịch (Hạ Long, Cát Bà) và than đá Quảng Ninh.',
      },
      {
        label: 'Dân số đông và chất lượng nhân lực dẫn đầu',
        detail: 'Mật độ dân số trên 1.000 người/km² (cao nhất cả nước); tập trung nhiều trường đại học, viện nghiên cứu tạo nguồn lao động có trình độ chuyên môn cao.',
      },
      {
        label: 'Mạng lưới đô thị dày đặc',
        detail: 'Tỉ lệ đô thị hóa tăng nhanh xung quanh đô thị đặc biệt Hà Nội, thành phố cảng Hải Phòng và các tỉnh Quảng Ninh, Bắc Ninh, Hưng Yên, Ninh Bình.',
      },
    ],
    quiz: [
      {
        question: 'Hệ thống sông nào bồi tụ nên Đồng bằng sông Hồng?',
        options: ['Hệ thống sông Tiền và sông Hậu', 'Hệ thống sông Hồng và sông Thái Bình', 'Hệ thống sông Mã và sông Cả', 'Hệ thống sông Đồng Nai'],
        correctIndex: 1,
        explanation: 'Đồng bằng sông Hồng là đồng bằng châu thổ rộng lớn thứ hai cả nước, được bồi tụ bởi phù sa của hệ thống sông Hồng và sông Thái Bình.',
      },
      {
        question: 'Lợi thế nổi bật nhất về nguồn lực con người của Đồng bằng sông Hồng là gì?',
        options: [
          'Mật độ dân số thấp nhất nước',
          'Nguồn lao động dồi dào với tỉ lệ qua đào tạo và trình độ chuyên môn thuộc nhóm cao nhất nước',
          'Không có quá trình đô thị hóa',
          'Lao động chỉ làm nghề đánh bắt xa bờ',
        ],
        correctIndex: 1,
        explanation: 'Tập trung nhiều cơ sở giáo dục đại học và trung tâm nghiên cứu lớn, vùng sở hữu đội ngũ lao động trình độ cao thu hút mạnh công nghiệp công nghệ cao và dịch vụ.',
      },
      {
        question: 'Tỉnh, thành phố nào sau đây nằm trong vùng Đồng bằng sông Hồng và có Vịnh Hạ Long cùng mỏ than lớn?',
        options: ['Quảng Ninh', 'Thanh Hóa', 'Lạng Sơn', 'Nghệ An'],
        correctIndex: 0,
        explanation: 'Quảng Ninh thuộc vùng Đồng bằng sông Hồng (theo quy hoạch 6 vùng kinh tế - xã hội hiện nay), giàu tài nguyên than đá, cảng biển và du lịch biển đảo.',
      },
    ],
  },
  {
    id: '20',
    category: 'vung-kinh-te',
    topic: TOPIC_NAME,
    title: 'Đồng bằng sông Hồng: Kinh tế năng động',
    region: 'Tam giác tăng trưởng Hà Nội – Hải Phòng – Quảng Ninh',
    shortDesc: 'Vùng kinh tế phát triển hàng đầu phía Bắc với công nghiệp điện tử – cơ khí, dịch vụ tài chính – logistics hiện đại và nông nghiệp thâm canh năng suất cao.',
    keyTakeaway: 'Kinh tế chuyển dịch mạnh sang công nghiệp công nghệ cao và dịch vụ; dẫn đầu năng suất lúa cả nước và phát triển mạnh vụ đông giá trị cao.',
    image: IMG_SERVICE,
    videoUrl: 'https://youtu.be/pnRidsh7dt0',
    knowledge: [
      {
        label: 'Công nghiệp công nghệ cao bứt phá',
        detail: 'Phát triển mạnh sản xuất điện tử, bán dẫn, ô tô, đóng tàu, cơ khí chế tạo và vật liệu xây dựng tập trung tại Hà Nội, Bắc Ninh, Hải Phòng, Hưng Yên, Ninh Bình và Quảng Ninh.',
      },
      {
        label: 'Dịch vụ thương mại, tài chính và cảng biển',
        detail: 'Hà Nội là trung tâm tài chính, thương mại, công nghệ số; cụm cảng Hải Phòng – Quảng Ninh đảm nhận cửa ngõ xuất nhập khẩu lớn nhất miền Bắc; du lịch di sản – biển đảo hút khách.',
      },
      {
        label: 'Nông nghiệp thâm canh và cây vụ đông',
        detail: 'Năng suất lúa đạt mức cao nhất cả nước; phát triển mạnh rau quả vụ đông chất lượng cao, hoa cây cảnh, chăn nuôi lợn, gia cầm và nuôi trồng thủy sản ven biển.',
      },
      {
        label: 'Tam giác tăng trưởng Hà Nội – Hải Phòng – Quảng Ninh',
        detail: 'Hành lang kinh tế sôi động với hạ tầng cao tốc, cảng nước sâu Lạch Huyện và sân bay quốc tế tạo sức lan tỏa cho toàn miền Bắc.',
      },
    ],
    quiz: [
      {
        question: 'Ba địa phương tạo nên tam giác tăng trưởng kinh tế năng động nhất vùng Đồng bằng sông Hồng là gì?',
        options: [
          'Hưng Yên – Ninh Bình – Bắc Ninh',
          'Hà Nội – Hải Phòng – Quảng Ninh',
          'Bắc Ninh – Hưng Yên – Phú Thọ',
          'Ninh Bình – Hưng Yên – Thanh Hóa',
        ],
        correctIndex: 1,
        explanation: 'Tam giác Hà Nội – Hải Phòng – Quảng Ninh kết nối trung tâm hành chính – tài chính, cảng biển công nghiệp và du lịch – năng lượng.',
      },
      {
        question: 'Nét đặc trưng nổi bật của nông nghiệp Đồng bằng sông Hồng so với các đồng bằng phía Nam là gì?',
        options: [
          'Chuyên canh cà phê và cao su diện tích lớn',
          'Có vụ đông trồng nhiều rau, củ, quả ôn đới và năng suất lúa cao nhất cả nước',
          'Không trồng cây lương thực',
          'Diện tích đất bình quân đầu người lớn nhất nước',
        ],
        correctIndex: 1,
        explanation: 'Nhờ mùa đông lạnh và trình độ thâm canh cao, vùng biến vụ đông thành vụ sản xuất hàng hóa giá trị cao bên cạnh năng suất lúa đứng đầu cả nước.',
      },
      {
        question: 'Thách thức môi trường cần ưu tiên xử lí trong quá trình phát triển nhanh của Đồng bằng sông Hồng là gì?',
        options: [
          'Thiếu hụt hệ thống đường cao tốc',
          'Ô nhiễm nguồn nước sông, không khí đô thị và thu hẹp đất nông nghiệp',
          'Mật độ dân cư quá thưa thớt',
          'Không có thị trường tiêu thụ tại chỗ',
        ],
        correctIndex: 1,
        explanation: 'Quá trình đô thị hóa và công nghiệp hóa dày đặc đòi hỏi kiểm soát nghiêm ngặt xử lí nước thải, rác thải và phát triển hạ tầng xanh.',
      },
    ],
  },
  {
    id: '21',
    category: 'vung-kinh-te',
    topic: TOPIC_NAME,
    title: 'Bắc Trung Bộ: Đặc điểm & Kinh tế',
    region: '5 tỉnh, thành phố: Thanh Hóa, Nghệ An, Hà Tĩnh, Quảng Trị, TP. Huế',
    shortDesc: 'Vùng đất hẹp ngang giữ vai trò cầu nối Bắc – Nam và cửa ngõ ra biển của Lào, có cấu trúc lãnh thổ đồng bộ rừng – đồng bằng – biển đảo.',
    keyTakeaway: 'Tỉnh nào cũng có đủ núi, đồng bằng và biển; phát triển kinh tế liên hoàn lâm nghiệp – nông nghiệp – công nghiệp ven biển (lọc dầu, thép, xi măng) và du lịch di sản.',
    image: IMG_TRANSPORT_FALLBACK_REF(),
    videoUrl: 'https://youtu.be/Ft8fXXXTxy0',
    knowledge: [
      {
        label: 'Cấu trúc lãnh thổ 3 dải từ tây sang đông',
        detail: 'Phía tây là dãy Trường Sơn Bắc giàu rừng và khoáng sản (sắt, đá vôi, crôm); ở giữa là dải đồng bằng ven biển; phía đông là vùng biển giàu hải sản và cửa sông.',
      },
      {
        label: 'Cầu nối giao thông và hành lang Đông – Tây',
        detail: 'Nối miền Bắc với miền Nam qua Quốc lộ 1, cao tốc Bắc – Nam, đường sắt; kết nối Lào và Đông Bắc Thái Lan ra Biển Đông qua các cửa khẩu Lao Bảo, Cầu Treo, Cha Lo.',
      },
      {
        label: 'Nông – lâm – ngư nghiệp liên hoàn và công nghiệp ven biển',
        detail: 'Phát triển lâm nghiệp, chăn nuôi bò, cây công nghiệp (lạc, mía, cà phê, cao su); các khu kinh tế ven biển Nghi Sơn, Vũng Áng phát triển lọc hóa dầu, luyện thép, xi măng và năng lượng.',
      },
      {
        label: 'Du lịch di sản nổi bật và ứng phó thiên tai',
        detail: 'Sở hữu các di sản UNESCO (Cố đô Huế, Phong Nha – Kẻ Bàng, Thành Nhà Hồ) cùng nhiều bãi biển đẹp; luôn chú trọng phòng chống bão, lũ lụt và gió phơn Tây Nam khô nóng.',
      },
    ],
    quiz: [
      {
        question: 'Đặc điểm hình thể và cấu trúc địa hình rất đặc trưng của tất cả 5 tỉnh, thành phố Bắc Trung Bộ là gì?',
        options: [
          'Hoàn toàn không giáp biển',
          'Từ tây sang đông tỉnh, thành phố nào cũng có núi – gò đồi, đồng bằng và biển',
          'Chỉ toàn đồng bằng châu thổ rộng lớn',
          'Không có đường biên giới với Lào',
        ],
        correctIndex: 1,
        explanation: 'Cấu trúc 3 dải địa hình giúp mỗi tỉnh, thành phố Bắc Trung Bộ phát triển cơ cấu nông – lâm – ngư nghiệp liên hoàn và gắn kết miền núi với ven biển.',
      },
      {
        question: 'Hai khu kinh tế ven biển đóng vai trò động lực công nghiệp lớn ở Bắc Trung Bộ hiện nay là đâu?',
        options: [
          'Nghi Sơn (Thanh Hóa) và Vũng Áng (Hà Tĩnh)',
          'Dung Quất và Chu Lai',
          'Phú Quốc và Năm Căn',
          'Đình Vũ và Vân Đồn',
        ],
        correctIndex: 0,
        explanation: 'Khu kinh tế Nghi Sơn (lọc hóa dầu, nhiệt điện, xi măng) và Vũng Áng (luyện thép, cảng nước sâu, năng lượng) là hai cực công nghiệp lớn của vùng.',
      },
      {
        question: 'Loại hình thiên tai thường gây ảnh hưởng rõ rệt đến đời sống và sản xuất ở Bắc Trung Bộ là gì?',
        options: [
          'Động đất mạnh và núi lửa',
          'Bão, áp thấp nhiệt đới, lũ lụt và gió Tây khô nóng',
          'Băng tuyết kéo dài nửa năm',
          'Sóng thần xảy ra hằng tháng',
        ],
        correctIndex: 1,
        explanation: 'Vùng chịu ảnh hưởng mạnh của bão, mưa lũ lớn vào mùa thu – đông và gió phơn Tây Nam khô nóng vào mùa hè, nên trồng rừng phòng hộ rất quan trọng.',
      },
    ],
  },
  {
    id: '22',
    category: 'vung-kinh-te',
    topic: TOPIC_NAME,
    title: 'Duyên hải Nam Trung Bộ và Tây Nguyên: Đặc điểm & Kinh tế biển',
    region: '6 tỉnh, thành phố: TP. Đà Nẵng, Quảng Ngãi, Gia Lai, Đắk Lắk, Khánh Hòa, Lâm Đồng',
    shortDesc: 'Vùng Duyên hải Nam Trung Bộ và Tây Nguyên sở hữu đường bờ biển dài khúc khuỷu với nhiều vũng vịnh nước sâu, kết nối trực tiếp cao nguyên với Biển Đông, hai quần đảo Hoàng Sa – Trường Sa và nguồn nắng gió dồi dào.',
    keyTakeaway: 'Thế mạnh vượt trội của Duyên hải Nam Trung Bộ và Tây Nguyên về kinh tế biển tổng hợp: cảng nước sâu, hải sản, nghề muối, du lịch biển – cao nguyên và năng lượng tái tạo.',
    image: IMG_MARITIME,
    videoUrl: 'https://youtu.be/Sx9Ppob4O8U',
    knowledge: [
      {
        label: 'Bờ biển khúc khuỷu giàu vũng vịnh và đảo',
        detail: 'Vùng Duyên hải Nam Trung Bộ và Tây Nguyên có nhiều vũng vịnh kín gió, nước sâu lí tưởng xây cảng biển (Đà Nẵng, Dung Quất – Quảng Ngãi, cảng Quy Nhơn – Gia Lai, Vân Phong và Cam Ranh – Khánh Hòa); gắn liền hai quần đảo Hoàng Sa và Trường Sa.',
      },
      {
        label: 'Du lịch biển đảo, di sản và cao nguyên hàng đầu',
        detail: 'Nổi tiếng toàn cầu với TP. Đà Nẵng (cùng Phố cổ Hội An, Thánh địa Mỹ Sơn), biển Quy Nhơn (Gia Lai), vịnh Nha Trang (Khánh Hòa), Mũi Né (Lâm Đồng); kết nối trực tiếp với không gian cao nguyên tạo tuyến du lịch "Rừng – Biển" đặc sắc.',
      },
      {
        label: 'Thủy sản, nghề muối và công nghiệp ven biển',
        detail: 'Phát triển mạnh đánh bắt cá ngừ đại dương, nuôi tôm hùm, làm muối nổi tiếng (Sa Huỳnh – Quảng Ngãi, Cà Ná – Khánh Hòa); các trung tâm công nghiệp lớn như Đà Nẵng (khu kinh tế Chu Lai), Dung Quất (Quảng Ngãi).',
      },
      {
        label: 'Trung tâm năng lượng tái tạo quốc gia',
        detail: 'Tận dụng khí hậu nắng nhiều, gió mạnh quanh năm tại Khánh Hòa, Lâm Đồng, Gia Lai, Đắk Lắk để phát triển điện mặt trời và điện gió trên bờ, gần bờ.',
      },
    ],
    quiz: [
      {
        question: 'Lợi thế tự nhiên lớn nhất để vùng Duyên hải Nam Trung Bộ và Tây Nguyên xây dựng hàng loạt cảng biển nước sâu là gì?',
        options: [
          'Bờ biển có nhiều vũng vịnh sâu, kín gió gần tuyến hàng hải quốc tế',
          'Hệ thống sông lớn giàu phù sa bồi lấp mạnh',
          'Rừng ngập mặn dày đặc toàn bộ bờ biển',
          'Không có đảo ven bờ',
        ],
        correctIndex: 0,
        explanation: 'Nhiều nhánh núi đâm ngang ra biển tạo các vũng vịnh nước sâu tại Đà Nẵng, Quảng Ngãi, Gia Lai và Khánh Hòa rất thuận lợi lập cảng biển lớn.',
      },
      {
        question: 'Hai tỉnh thuộc vùng Duyên hải Nam Trung Bộ và Tây Nguyên nổi tiếng hàng đầu về sản xuất muối công nghiệp, điện gió và điện mặt trời là đâu?',
        options: [
          'Đà Nẵng và Quảng Ngãi',
          'Khánh Hòa và Lâm Đồng',
          'Quảng Ngãi và Gia Lai',
          'Đắk Lắk và Đà Nẵng',
        ],
        correctIndex: 1,
        explanation: 'Khánh Hòa và Lâm Đồng có những vùng ven biển nắng nhiều nhất cả nước với số giờ nắng cao và gió mạnh ổn định, lí tưởng cho nghề muối và năng lượng tái tạo.',
      },
      {
        question: 'Lợi thế chiến lược về không gian phát triển của vùng Duyên hải Nam Trung Bộ và Tây Nguyên khi gắn kết dải ven biển với khu vực cao nguyên là gì?',
        options: [
          'Cắt đứt giao thương giữa cao nguyên và vùng biển',
          'Kết nối trực tiếp vùng nguyên liệu cao nguyên với hệ thống cảng biển nước sâu và giao thương quốc tế',
          'Chỉ tập trung phát triển duy nhất nghề đánh bắt ven bờ',
          'Ngăn cách miền Trung với giao thông cả nước',
        ],
        correctIndex: 1,
        explanation: 'Thông qua các tuyến quốc lộ và cao tốc Đông – Tây (QL19, QL24, QL26, QL27...), dải ven biển của vùng Duyên hải Nam Trung Bộ và Tây Nguyên là cửa ngõ xuất khẩu nông sản cao nguyên ra Biển Đông thuận lợi nhất.',
      },
    ],
  },
  {
    id: '23',
    category: 'vung-kinh-te',
    topic: TOPIC_NAME,
    title: 'Duyên hải Nam Trung Bộ và Tây Nguyên: Đất đỏ ba-dan & Tài nguyên rừng',
    region: 'Khu vực cao nguyên thuộc Quảng Ngãi, Gia Lai, Đắk Lắk, Lâm Đồng',
    shortDesc: 'Khu vực cao nguyên của vùng Duyên hải Nam Trung Bộ và Tây Nguyên nổi bật với các cao nguyên xếp tầng phủ đất đỏ ba-dan màu mỡ, giàu tài nguyên rừng và đậm đà bản sắc văn hóa cồng chiêng.',
    keyTakeaway: 'Vị trí chiến lược ngã ba Đông Dương nối liền ra Biển Đông; đất đỏ ba-dan tầng dày, khí hậu phân hóa theo độ cao, giàu bô-xít, tài nguyên rừng và văn hóa các dân tộc tại chỗ.',
    image: IMG_HIGHLANDS,
    videoUrl: 'https://youtu.be/ku-0NsMCsnw',
    knowledge: [
      {
        label: 'Vị trí chiến lược đặc biệt',
        detail: 'Phía tây vùng Duyên hải Nam Trung Bộ và Tây Nguyên giáp Lào và Cam-pu-chia ở ngã ba Đông Dương, phía nam kề cận Đông Nam Bộ và phía đông mở rộng ra Biển Đông — giữ vị trí trọng yếu về quốc phòng, an ninh và liên kết vùng.',
      },
      {
        label: 'Các cao nguyên xếp tầng và đất đỏ ba-dan',
        detail: 'Gồm các cao nguyên Pleiku (Gia Lai), Đắk Lắk, Mơ Nông, Lâm Viên, Di Linh (Lâm Đồng) và vùng cao nguyên phía tây Quảng Ngãi với diện tích đất đỏ ba-dan màu mỡ lớn nhất cả nước, rất phù hợp lập vùng chuyên canh lớn.',
      },
      {
        label: 'Khí hậu cận xích đạo phân hóa theo độ cao',
        detail: 'Khu vực cao nguyên có hai mùa mưa – khô rõ rệt; các cao nguyên cao trên 1.000 m thuộc tỉnh Lâm Đồng có khí hậu mát mẻ quanh năm thuận lợi cho rau hoa ôn đới và du lịch nghỉ dưỡng.',
      },
      {
        label: 'Tài nguyên rừng và văn hóa cồng chiêng',
        detail: 'Giàu rừng tự nhiên, đa dạng sinh học cao và nổi tiếng với Không gian văn hóa Cồng chiêng Tây Nguyên (Di sản văn hóa phi vật thể đại diện của nhân loại).',
      },
    ],
    quiz: [
      {
        question: 'Điểm nổi bật về vị trí chiến lược của vùng Duyên hải Nam Trung Bộ và Tây Nguyên là gì?',
        options: [
          'Chỉ giáp biển, không có đường biên giới trên bộ',
          'Phía tây giáp Lào và Cam-pu-chia ở ngã ba Đông Dương, phía đông giáp Biển Đông rộng lớn',
          'Nằm hoàn toàn ở phía Bắc vĩ tuyến 20',
          'Không tiếp giáp với Đông Nam Bộ',
        ],
        correctIndex: 1,
        explanation: 'Vùng Duyên hải Nam Trung Bộ và Tây Nguyên hội tụ lợi thế chiến lược kép: phía tây giáp Lào, Cam-pu-chia ở ngã ba Đông Dương và phía đông sở hữu bờ biển dài với nhiều cảng nước sâu.',
      },
      {
        question: 'Khó khăn lớn nhất về khí hậu đối với sản xuất nông nghiệp tại khu vực cao nguyên của vùng Duyên hải Nam Trung Bộ và Tây Nguyên là gì?',
        options: [
          'Mùa đông có băng tuyết kéo dài',
          'Mùa khô kéo dài dễ gây thiếu nước tưới và nguy cơ cháy rừng',
          'Ngập lụt triều cường quanh năm',
          'Độ ẩm không khí luôn bão hòa cả năm',
        ],
        correctIndex: 1,
        explanation: 'Mùa khô sâu sắc kéo dài 4–5 tháng ở khu vực cao nguyên làm mực nước ngầm hạ thấp, đòi hỏi xây dựng hồ thủy lợi, tưới tiết kiệm nước và bảo vệ rừng giữ nguồn nước.',
      },
      {
        question: 'Di sản văn hóa nổi tiếng của các dân tộc tại vùng Duyên hải Nam Trung Bộ và Tây Nguyên được UNESCO ghi danh là gì?',
        options: [
          'Dân ca Quan họ',
          'Không gian văn hóa Cồng chiêng Tây Nguyên',
          'Đờn ca tài tử Nam Bộ',
          'Nhã nhạc cung đình Huế',
        ],
        correctIndex: 1,
        explanation: 'Không gian văn hóa Cồng chiêng Tây Nguyên gắn bó mật thiết với đời sống cộng đồng của các dân tộc Ba Na, Gia Rai, Ê Đê, Cơ Ho, Mơ Nông... trong vùng Duyên hải Nam Trung Bộ và Tây Nguyên.',
      },
    ],
  },
  {
    id: '24',
    category: 'vung-kinh-te',
    topic: TOPIC_NAME,
    title: 'Duyên hải Nam Trung Bộ và Tây Nguyên: Cây công nghiệp & Năng lượng',
    region: 'Thủ phủ cà phê, hồ tiêu, sầu riêng, bô-xít & năng lượng sạch',
    shortDesc: 'Vùng Duyên hải Nam Trung Bộ và Tây Nguyên dẫn đầu cả nước về cây công nghiệp lâu năm và cây ăn quả giá trị cao, đồng thời là trung tâm thủy điện, điện gió, điện mặt trời và khai thác bô-xít lớn.',
    keyTakeaway: 'Duyên hải Nam Trung Bộ và Tây Nguyên đứng đầu cả nước về cà phê và hồ tiêu; phát triển mạnh sầu riêng, chanh dây, rau hoa công nghệ cao Lâm Đồng; kết hợp thủy điện bậc thang, điện gió và công nghiệp a-lu-min.',
    image: IMG_HIGHLANDS,
    videoUrl: 'https://youtu.be/-Ou3Xmjq3g4',
    knowledge: [
      {
        label: 'Vùng chuyên canh cây công nghiệp lâu năm số 1',
        detail: 'Vùng Duyên hải Nam Trung Bộ và Tây Nguyên chiếm phần lớn diện tích và sản lượng cà phê (đặc biệt Đắk Lắk, Lâm Đồng, Gia Lai), hồ tiêu và diện tích lớn cao su, chè; sản phẩm xuất khẩu đi khắp thế giới.',
      },
      {
        label: 'Cây ăn quả đặc sản và nông nghiệp công nghệ cao',
        detail: 'Phát triển nhanh sầu riêng, bơ, chanh dây, mắc ca; tỉnh Lâm Đồng (cao nguyên Lâm Viên) dẫn đầu cả nước về nông nghiệp ứng dụng công nghệ cao trồng rau, hoa và dâu tây.',
      },
      {
        label: 'Thủy điện bậc thang và năng lượng tái tạo',
        detail: 'Các bậc thang thủy điện trên hệ thống sông Xê Xan (Yaly, Sê San 3–4), sông Xrê Pôk (Buôn Kuốp) và sông Đồng Nai kết hợp làn sóng đầu tư điện gió, điện mặt trời quy mô lớn toàn vùng.',
      },
      {
        label: 'Khai thác bô-xít và du lịch sinh thái – văn hóa',
        detail: 'Phát triển công nghiệp khai thác, chế biến bô-xít – a-lu-min (Tân Rai, Nhân Cơ tại tỉnh Lâm Đồng) gắn với bảo vệ môi trường; du lịch sinh thái – nghỉ dưỡng phát triển mạnh tại Lâm Đồng, Đắk Lắk, Gia Lai, Quảng Ngãi.',
      },
    ],
    quiz: [
      {
        question: 'Vùng Duyên hải Nam Trung Bộ và Tây Nguyên đứng đầu cả nước về sản lượng hai loại cây công nghiệp lâu năm nào?',
        options: ['Chè và đay', 'Cà phê và hồ tiêu', 'Mía và lạc', 'Dừa và cói'],
        correctIndex: 1,
        explanation: 'Nhờ đất đỏ ba-dan màu mỡ và khí hậu thuận lợi, vùng Duyên hải Nam Trung Bộ và Tây Nguyên chiếm phần lớn sản lượng cà phê và hồ tiêu của Việt Nam.',
      },
      {
        question: 'Khoáng sản có trữ lượng hàng tỉ tấn tạo thế mạnh phát triển công nghiệp a-lu-min ở vùng Duyên hải Nam Trung Bộ và Tây Nguyên là gì?',
        options: ['Than đá', 'Bô-xít', 'Dầu mỏ', 'A-pa-tít'],
        correctIndex: 1,
        explanation: 'Vùng Duyên hải Nam Trung Bộ và Tây Nguyên nắm giữ trữ lượng quặng bô-xít lớn nhất nước ta, đặc biệt tập trung tại tỉnh Lâm Đồng.',
      },
      {
        question: 'Tỉnh nào thuộc vùng Duyên hải Nam Trung Bộ và Tây Nguyên nổi tiếng đi đầu cả nước về nông nghiệp công nghệ cao (rau, hoa trong nhà kính)?',
        options: ['Lâm Đồng', 'Quảng Ngãi', 'Khánh Hòa', 'Gia Lai'],
        correctIndex: 0,
        explanation: 'Cao nguyên Lâm Viên thuộc tỉnh Lâm Đồng có khí hậu ôn hòa quanh năm và trình độ ứng dụng nông nghiệp công nghệ cao hàng đầu Việt Nam.',
      },
    ],
  },
  {
    id: '25',
    category: 'vung-kinh-te',
    topic: TOPIC_NAME,
    title: 'Đông Nam Bộ: Đầu tàu kinh tế cả nước',
    region: '3 tỉnh, thành phố: TP. Hồ Chí Minh, Đồng Nai, Tây Ninh',
    shortDesc: 'Vùng có tốc độ phát triển năng động nhất, đóng góp tỉ trọng lớn nhất vào GDP, thu ngân sách, kim ngạch xuất khẩu và thu hút đầu tư nước ngoài của Việt Nam.',
    keyTakeaway: 'Dẫn đầu cả nước về quy mô GRDP, công nghiệp công nghệ cao, khai thác dầu khí, dịch vụ tài chính – logistics và diện tích cây cao su, điều.',
    image: IMG_SOCIETY,
    videoUrl: 'https://youtu.be/9VKJOlKi50A',
    knowledge: [
      {
        label: 'Vị trí bản lề và hạ tầng hiện đại nhất nước',
        detail: 'Cầu nối giữa Tây Nguyên, Duyên hải Nam Trung Bộ và ĐBSCL; sở hữu cảng nước sâu Cái Mép – Thị Vải, sân bay Tân Sơn Nhất và đang xây dựng sân bay quốc tế Long Thành.',
      },
      {
        label: 'Trung tâm công nghiệp hàng đầu cả nước',
        detail: 'Cơ cấu công nghiệp hiện đại: khai thác dầu khí ngoài khơi, điện tử, cơ khí, hóa dầu, chế biến thực phẩm và hàng tiêu dùng, tập trung tại TP. Hồ Chí Minh, Đồng Nai và Tây Ninh.',
      },
      {
        label: 'Đầu tàu dịch vụ, tài chính và thương mại',
        detail: 'TP. Hồ Chí Minh là trung tâm tài chính, ngân hàng, thương mại, công nghệ thông tin, khởi nghiệp và du lịch lớn bậc nhất Việt Nam.',
      },
      {
        label: 'Nông nghiệp hàng hóa và thách thức phát triển',
        detail: 'Đứng đầu cả nước về diện tích cao su và điều (Đồng Nai, Tây Ninh); đang tập trung giải quyết ùn tắc giao thông, ngập úng đô thị và ô nhiễm lưu vực sông Đồng Nai.',
      },
    ],
    quiz: [
      {
        question: 'Vai trò nổi bật nhất của Đông Nam Bộ trong nền kinh tế Việt Nam là gì?',
        options: [
          'Vùng trồng lúa lớn nhất cả nước',
          'Đầu tàu kinh tế có đóng góp lớn nhất vào GDP, xuất khẩu và thu ngân sách quốc gia',
          'Vùng khai thác than đá lớn nhất',
          'Vùng có tỉ lệ đô thị hóa thấp nhất',
        ],
        correctIndex: 1,
        explanation: 'Dù diện tích không lớn, Đông Nam Bộ đóng góp tỉ trọng hàng đầu về GDP, giá trị sản xuất công nghiệp, dịch vụ và vốn FDI cả nước.',
      },
      {
        question: 'Hai loại cây công nghiệp lâu năm mà Đông Nam Bộ dẫn đầu cả nước về diện tích là gì?',
        options: ['Chè và quế', 'Cao su và điều', 'Cà phê và hồi', 'Dừa và ca cao'],
        correctIndex: 1,
        explanation: 'Đất xám trên phù sa cổ và đất đỏ ba-dan cùng địa hình lượn sóng nhẹ giúp Đông Nam Bộ dẫn đầu nước ta về cây cao su và cây điều.',
      },
      {
        question: 'Cụm cảng biển nước sâu nào của Đông Nam Bộ đón được tàu container cỡ lớn đi thẳng châu Âu và Bắc Mỹ?',
        options: ['Cảng Cái Mép – Thị Vải (TP. Hồ Chí Minh)', 'Cảng Sông Hồng', 'Cảng Cần Thơ', 'Cảng Cửa Lò'],
        correctIndex: 0,
        explanation: 'Cụm cảng Cái Mép – Thị Vải là cảng cửa ngõ quốc tế nước sâu hiện đại hàng đầu Việt Nam, đóng vai trò then chốt cho xuất nhập khẩu phía Nam.',
      },
    ],
  },
  {
    id: '26',
    category: 'vung-kinh-te',
    topic: TOPIC_NAME,
    title: 'Đồng bằng sông Cửu Long: Vựa lúa & Thủy sản lớn nhất',
    region: '5 tỉnh, thành phố: TP. Cần Thơ, Đồng Tháp, Vĩnh Long, An Giang, Cà Mau',
    shortDesc: 'Đồng bằng châu thổ rộng lớn nhất nước ta, cung cấp hơn 50% sản lượng lúa, hơn 90% gạo xuất khẩu, khoảng 60% trái cây và phần lớn thủy sản xuất khẩu.',
    keyTakeaway: 'Thế mạnh số 1 về lúa gạo, trái cây nhiệt đới và thủy sản; chiến lược phát triển hiện nay là "thuận thiên", thích ứng biến đổi khí hậu và xâm nhập mặn.',
    image: IMG_AGRI,
    videoUrl: 'https://youtu.be/itY22HPJX8k',
    knowledge: [
      {
        label: 'Địa hình thấp phẳng, hệ thống sông Tiền – sông Hậu',
        detail: 'Diện tích hơn 40 nghìn km² với mạng lưới sông ngòi, kênh rạch chằng chịt và diện tích đất phù sa ngọt màu mỡ rộng lớn nhất cả nước, giáp vịnh Thái Lan và Biển Đông.',
      },
      {
        label: 'Vựa lúa, vựa trái cây và thủy sản số 1 quốc gia',
        detail: 'Đóng góp trên 50% sản lượng lúa (giữ vững an ninh lương thực và xuất khẩu gạo), dẫn đầu trái cây nhiệt đới (xoài, sầu riêng, thanh long, bưởi, dừa) và nuôi trồng cá tra, tôm.',
      },
      {
        label: 'Công nghiệp chế biến, năng lượng sạch và du lịch sông nước',
        detail: 'Phát triển mạnh chế biến lương thực – thủy sản, điện khí, điện gió ven biển (Cà Mau, Cần Thơ, Vĩnh Long) và du lịch miệt vườn, chợ nổi, đảo Phú Quốc (An Giang).',
      },
      {
        label: 'Thích ứng biến đổi khí hậu theo hướng "thuận thiên"',
        detail: 'Chủ động ứng phó nước biển dâng, sạt lở bờ sông – bờ biển, sụt lún và xâm nhập mặn bằng chuyển đổi mô hình lúa – tôm, cây chịu mặn, hồ trữ ngọt và cao tốc kết nối vùng.',
      },
    ],
    quiz: [
      {
        question: 'Đồng bằng sông Cửu Long đóng góp khoảng bao nhiêu phần trăm sản lượng lúa của cả nước?',
        options: ['Khoảng 15%', 'Khoảng 25%', 'Hơn 50%', 'Dưới 10%'],
        correctIndex: 2,
        explanation: 'Đồng bằng sông Cửu Long sản xuất hơn 50% sản lượng lúa và trên 90% lượng gạo xuất khẩu của Việt Nam.',
      },
      {
        question: 'Thách thức tự nhiên nghiêm trọng nhất đe dọa sản xuất nông nghiệp ở Đồng bằng sông Cửu Long hiện nay là gì?',
        options: [
          'Rét đậm và băng giá mùa đông',
          'Biến đổi khí hậu, nước biển dâng, xâm nhập mặn và sạt lở đất',
          'Địa hình núi cao hiểm trở',
          'Thiếu hoàn toàn hệ thống sông rạch',
        ],
        correctIndex: 1,
        explanation: 'Do địa hình rất thấp và bằng phẳng, ĐBSCL là một trong những đồng bằng chịu tác động mạnh nhất thế giới từ nước biển dâng, hạn mặn và suy giảm phù sa thượng nguồn.',
      },
      {
        question: 'Mô hình sản xuất nông nghiệp "thuận thiên" tiêu biểu ở vùng ven biển Đồng bằng sông Cửu Long là gì?',
        options: [
          'Độc canh lúa 3 vụ ở vùng nước mặn quanh năm',
          'Mô hình luân canh lúa – tôm và nuôi trồng thủy sản kết hợp bảo vệ rừng ngập mặn',
          'Trồng cây ôn đới chịu lạnh',
          'Khai thác than lộ thiên',
        ],
        correctIndex: 1,
        explanation: 'Mô hình lúa mùa mưa – tôm mùa khô và tôm – rừng ngập mặn vừa thích ứng tốt với độ mặn tự nhiên vừa tạo thu nhập bền vững, bảo vệ hệ sinh thái.',
      },
    ],
  },
  {
    id: '27',
    category: 'bien-dao-lien-ket',
    topic: TOPIC_NAME,
    title: 'Các vùng kinh tế trọng điểm của Việt Nam',
    region: '4 vùng động lực: Bắc Bộ, miền Trung, phía Nam và ĐBSCL',
    shortDesc: 'Những khu vực hội tụ lợi thế vượt trội về vị trí, hạ tầng, nhân lực và khoa học công nghệ, đóng vai trò đầu tàu dẫn dắt tăng trưởng cả nước.',
    keyTakeaway: '4 vùng kinh tế trọng điểm (trong đó Vùng kinh tế trọng điểm phía Nam và Bắc Bộ đóng góp lớn nhất) tạo động lực thu hút FDI, đổi mới sáng tạo và lan tỏa phát triển.',
    image: IMG_SOCIETY,
    videoUrl: 'https://youtu.be/Q0NlJY-uIds',
    knowledge: [
      {
        label: 'Đặc trưng của vùng kinh tế trọng điểm',
        detail: 'Hội tụ đầy đủ hạ tầng giao thông (cảng biển, sân bay, cao tốc), nguồn lao động chất lượng cao, năng lực khoa học công nghệ và khả năng thu hút vốn đầu tư mạnh.',
      },
      {
        label: 'Vùng kinh tế trọng điểm Bắc Bộ và phía Nam',
        detail: 'Hai đầu tàu lớn nhất cả nước với hạt nhân là Thủ đô Hà Nội (phía Bắc) và TP. Hồ Chí Minh (phía Nam), dẫn đầu về công nghiệp công nghệ cao, tài chính, thương mại và xuất khẩu.',
      },
      {
        label: 'Vùng kinh tế trọng điểm miền Trung và ĐBSCL',
        detail: 'Miền Trung (trung tâm Đà Nẵng) mạnh về kinh tế biển, cảng nước sâu, lọc hóa dầu, du lịch; ĐBSCL (trung tâm Cần Thơ) mạnh về nông nghiệp công nghệ cao, chế biến lương thực – thủy sản và năng lượng.',
      },
      {
        label: 'Vai trò dẫn dắt và lan tỏa vùng',
        detail: 'Đóng góp trên 70% GDP và phần lớn thu ngân sách quốc gia, đồng thời chuyển giao công nghệ, kết nối thị trường và thúc đẩy các vùng xung quanh cùng phát triển.',
      },
    ],
    quiz: [
      {
        question: 'Nước ta hình thành bao nhiêu vùng kinh tế trọng điểm (vùng động lực phát triển chính)?',
        options: ['2 vùng', '3 vùng', '4 vùng', '6 vùng'],
        correctIndex: 2,
        explanation: 'Việt Nam có 4 vùng kinh tế trọng điểm: Bắc Bộ, miền Trung, phía Nam và vùng Đồng bằng sông Cửu Long.',
      },
      {
        question: 'Thành phố nào giữ vai trò hạt nhân trung tâm của Vùng kinh tế trọng điểm miền Trung?',
        options: ['Đà Nẵng', 'Cần Thơ', 'Hải Phòng', 'Phú Thọ'],
        correctIndex: 0,
        explanation: 'Đà Nẵng là trung tâm kinh tế, du lịch, cảng biển và công nghệ thông tin hàng đầu của Vùng kinh tế trọng điểm miền Trung.',
      },
      {
        question: 'Mục tiêu cốt lõi của việc xây dựng các vùng kinh tế trọng điểm là gì?',
        options: [
          'Tách biệt các tỉnh giàu khỏi các tỉnh miền núi',
          'Tạo cực tăng trưởng mạnh, thu hút đầu tư và lan tỏa động lực phát triển ra các vùng lân cận',
          'Chỉ phát triển sản xuất nông nghiệp tự cung tự cấp',
          'Hạn chế giao thương với quốc tế',
        ],
        correctIndex: 1,
        explanation: 'Các vùng kinh tế trọng điểm đi trước về hạ tầng và công nghệ, tạo nguồn lực tài chính và hiệu ứng lan tỏa cho cả nền kinh tế.',
      },
    ],
  },
  {
    id: '28',
    category: 'bien-dao-lien-ket',
    topic: TOPIC_NAME,
    title: 'Liên kết vùng trong phát triển kinh tế - xã hội',
    region: 'Kết nối hạ tầng, chuỗi cung ứng & tài nguyên liên vùng',
    shortDesc: 'Liên kết vùng giúp phát huy thế mạnh bổ sung giữa các địa phương, tối ưu hóa hạ tầng dùng chung và khắc phục tình trạng đầu tư dàn trải.',
    keyTakeaway: 'Ba trụ cột liên kết vùng: kết nối hạ tầng giao thông – logistics, hình thành chuỗi giá trị sản xuất – tiêu thụ và phối hợp bảo vệ tài nguyên, ứng phó thiên tai.',
    image: IMG_SERVICE,
    videoUrl: 'https://youtu.be/B2NO7STinpA',
    knowledge: [
      {
        label: 'Tầm quan trọng của liên kết vùng',
        detail: 'Mỗi địa phương có lợi thế khác nhau (vùng nguyên liệu, vùng chế biến, cảng xuất khẩu, thị trường tiêu thụ); liên kết giúp tạo quy mô lớn và nâng sức cạnh tranh chung.',
      },
      {
        label: 'Liên kết hạ tầng giao thông và logistics',
        detail: 'Xây dựng mạng lưới cao tốc liên vùng, đường vành đai (Vành đai 4 Hà Nội, Vành đai 3 TP.HCM), kết nối Tây Nguyên với cảng biển miền Trung và ĐBSCL với Đông Nam Bộ.',
      },
      {
        label: 'Liên kết chuỗi giá trị sản xuất và du lịch',
        detail: 'Kết nối nông sản vùng cao, đồng bằng với trung tâm chế biến – xuất khẩu; hình thành các tuyến du lịch liên tỉnh như "Con đường di sản miền Trung" hay "Rừng vàng – Biển bạc".',
      },
      {
        label: 'Phối hợp quản lí tài nguyên và môi trường',
        detail: 'Các tỉnh cùng lưu vực sông (sông Hồng, sông Đồng Nai, sông Mê Công) phải phối hợp điều tiết nguồn nước, chống ngập lụt, kiểm soát ô nhiễm và thích ứng biến đổi khí hậu.',
      },
    ],
    quiz: [
      {
        question: 'Yếu tố nào được xem là khâu đột phá đi trước để thúc đẩy liên kết vùng hiệu quả?',
        options: [
          'Đóng cửa giao thương giữa các tỉnh',
          'Đầu tư đồng bộ hạ tầng giao thông liên vùng và hệ thống logistics',
          'Mỗi tỉnh tự xây dựng tất cả các ngành giống hệt nhau',
          'Hạn chế lưu thông lao động giữa các địa phương',
        ],
        correctIndex: 1,
        explanation: 'Giao thông liên vùng thuận lợi (cao tốc, đường vành đai, cảng biển) giúp rút ngắn thời gian vận chuyển, giảm chi phí logistics và kết nối hiệu quả các cực tăng trưởng.',
      },
      {
        question: 'Ví dụ nào thể hiện rõ lợi ích bổ sung trong liên kết giữa Tây Nguyên và Duyên hải Nam Trung Bộ?',
        options: [
          'Tây Nguyên cung cấp nông sản, du lịch sinh thái núi rừng; Duyên hải Nam Trung Bộ cung cấp cảng biển xuất khẩu và du lịch biển',
          'Hai vùng không trao đổi hàng hóa với nhau',
          'Tây Nguyên mở cảng biển nước sâu riêng',
          'Cả hai vùng chỉ trồng duy nhất lúa nước',
        ],
        correctIndex: 0,
        explanation: 'Hai vùng bổ trợ tự nhiên cho nhau: nông sản Tây Nguyên đi ra biển qua cảng Nam Trung Bộ, đồng thời tạo sản phẩm du lịch kết hợp biển – cao nguyên độc đáo.',
      },
      {
        question: 'Vì sao việc bảo vệ nguồn nước sông lớn bắt buộc phải có sự liên kết giữa các địa phương?',
        options: [
          'Vì dòng chảy sông đi qua nhiều tỉnh; hoạt động ở thượng nguồn ảnh hưởng trực tiếp tới hạ lưu',
          'Vì mỗi con sông chỉ nằm gọn trong một xã',
          'Vì nước sông không dùng cho nông nghiệp',
          'Vì sông không liên quan đến sinh hoạt con người',
        ],
        correctIndex: 0,
        explanation: 'Quản lí tổng hợp lưu vực sông đòi hỏi phối hợp đồng bộ từ bảo vệ rừng đầu nguồn, vận hành hồ chứa đến xử lí nước thải dọc toàn tuyến sông.',
      },
    ],
  },
  {
    id: '29',
    category: 'bien-dao-lien-ket',
    topic: TOPIC_NAME,
    title: 'Phát triển bền vững và tăng trưởng xanh',
    region: 'Chiến lược quốc gia — hướng tới phát thải ròng bằng 0 năm 2050',
    shortDesc: 'Phát triển bền vững kết hợp hài hòa ba trụ cột: tăng trưởng kinh tế hiệu quả, tiến bộ – công bằng xã hội và bảo vệ tài nguyên, môi trường cho thế hệ tương lai.',
    keyTakeaway: 'Kinh tế tuần hoàn, chuyển dịch năng lượng sạch và mục tiêu Net Zero 2050 là định hướng xuyên suốt giúp Việt Nam phát triển thịnh vượng và xanh.',
    image: IMG_AGRI,
    videoUrl: 'https://youtu.be/-Oob4XjCEx0',
    knowledge: [
      {
        label: 'Ba trụ cột của phát triển bền vững',
        detail: 'Gồm phát triển kinh tế ổn định chất lượng cao; tiến bộ, công bằng xã hội (giảm nghèo, giáo dục, y tế); và bảo vệ tài nguyên thiên nhiên, đa dạng sinh học.',
      },
      {
        label: 'Chuyển đổi năng lượng và mục tiêu Net Zero 2050',
        detail: 'Việt Nam cam kết đạt phát thải ròng bằng 0 vào năm 2050 thông qua phát triển mạnh điện gió, điện mặt trời, tiết kiệm năng lượng và giao thông xanh.',
      },
      {
        label: 'Kinh tế tuần hoàn và giảm rác thải nhựa',
        detail: 'Tái chế, tái sử dụng phụ phẩm nông nghiệp và công nghiệp; giảm tiêu dùng nhựa dùng một lần; xây dựng đô thị xanh và nông nghiệp hữu cơ phát thải thấp.',
      },
      {
        label: 'Thích ứng chủ động với biến đổi khí hậu',
        detail: 'Đầu tư hệ thống cảnh báo sớm thiên tai, phục hồi rừng ngập mặn và rừng đầu nguồn, chuyển đổi sinh kế thích ứng tại ĐBSCL, miền Trung và miền núi.',
      },
    ],
    quiz: [
      {
        question: 'Phát triển bền vững dựa trên sự cân bằng hài hòa của ba trụ cột nào?',
        options: [
          'Kinh tế – Xã hội – Môi trường',
          'Khai khoáng – Đô thị hóa – Xuất khẩu thô',
          'Nông nghiệp – Lâm nghiệp – Thủy sản',
          'Đường bộ – Đường sắt – Đường biển',
        ],
        correctIndex: 0,
        explanation: 'Phát triển bền vững đòi hỏi tăng trưởng kinh tế đi đôi với công bằng xã hội và bảo vệ tài nguyên, môi trường sinh thái.',
      },
      {
        question: 'Việt Nam đặt mục tiêu đạt mức phát thải ròng bằng 0 (Net Zero) vào mốc thời gian nào?',
        options: ['Năm 2030', 'Năm 2040', 'Năm 2050', 'Năm 2100'],
        correctIndex: 2,
        explanation: 'Tại Hội nghị COP26, Việt Nam đã cam kết mạnh mẽ lộ trình đạt phát thải ròng bằng 0 vào năm 2050.',
      },
      {
        question: 'Hành động nào sau đây phản ánh đúng mô hình kinh tế tuần hoàn?',
        options: [
          'Đốt rơm rạ ngoài đồng gây khói bụi',
          'Tận dụng rơm rạ và phụ phẩm nông nghiệp làm phân hữu cơ, nấm ăn hoặc nhiên liệu sinh học',
          'Xả thẳng nước thải chưa xử lí ra sông',
          'Sử dụng càng nhiều bao bì nhựa dùng một lần càng tốt',
        ],
        correctIndex: 1,
        explanation: 'Kinh tế tuần hoàn biến chất thải, phụ phẩm của quá trình này thành đầu vào hữu ích của quá trình khác, giảm rác thải và phát thải khí nhà kính.',
      },
    ],
  },
  {
    id: '30',
    category: 'bien-dao-lien-ket',
    topic: TOPIC_NAME,
    title: 'Vùng biển đảo và kinh tế biển Việt Nam',
    region: 'Vùng biển rộng ~1 triệu km², 21 tỉnh/TP ven biển, Hoàng Sa & Trường Sa',
    shortDesc: 'Việt Nam là quốc gia biển giàu tiềm năng với hệ thống đảo ven bờ và hai quần đảo Hoàng Sa, Trường Sa; phát triển tổng hợp kinh tế biển gắn chặt với bảo vệ chủ quyền.',
    keyTakeaway: '4 ngành trụ cột kinh tế biển: thủy sản, du lịch biển đảo, hàng hải – cảng biển và khoáng sản – năng lượng biển, luôn gắn với bảo vệ môi trường và chủ quyền biển đảo.',
    image: IMG_MARITIME,
    videoUrl: 'https://youtu.be/A0tZo27ARuo',
    knowledge: [
      {
        label: 'Phạm vi vùng biển và hệ thống đảo, quần đảo',
        detail: 'Vùng biển Việt Nam rộng khoảng 1 triệu km² trên Biển Đông gồm 5 bộ phận theo UNCLOS 1982; có hàng nghìn đảo lớn nhỏ (Phú Quốc, Cát Bà, Lý Sơn, Côn Đảo...) và hai quần đảo Hoàng Sa, Trường Sa.',
      },
      {
        label: '4 ngành kinh tế biển mũi nhọn',
        detail: 'Gồm khai thác – nuôi trồng thủy sản xa bờ; du lịch biển đảo; giao thông vận tải biển – cảng nước sâu; và khai thác dầu khí, muối, điện gió ngoài khơi.',
      },
      {
        label: 'Khai thác tổng hợp và bảo vệ môi trường biển',
        detail: 'Các ngành kinh tế biển hỗ trợ lẫn nhau (cảng biển thúc đẩy du lịch và thủy sản); đồng thời phải bảo tồn rạn san hô, rừng ngập mặn và ngăn ngừa ô nhiễm rác thải nhựa đại dương.',
      },
      {
        label: 'Phát triển kinh tế gắn với bảo vệ chủ quyền biển đảo',
        detail: 'Xây dựng đảo xanh, đặc khu biển đảo vững mạnh, hỗ trợ ngư dân vươn khơi bám biển và giữ vững chủ quyền, quyền chủ quyền thiêng liêng của Tổ quốc trên Biển Đông.',
      },
    ],
    quiz: [
      {
        question: 'Hai quần đảo xa bờ có vị trí đặc biệt quan trọng về kinh tế và chủ quyền của Việt Nam trên Biển Đông là gì?',
        options: [
          'Cát Bà và Bạch Long Vĩ',
          'Hoàng Sa và Trường Sa',
          'Phú Quốc và Thổ Chu',
          'Côn Đảo và Phú Quý',
        ],
        correctIndex: 1,
        explanation: 'Quần đảo Hoàng Sa (TP. Đà Nẵng) và quần đảo Trường Sa (tỉnh Khánh Hòa) là bộ phận lãnh thổ thiêng liêng và có giá trị chiến lược to lớn của Việt Nam.',
      },
      {
        question: 'Vì sao Việt Nam cần phát triển tổng hợp kinh tế biển thay vì phát triển đơn lẻ từng ngành?',
        options: [
          'Vì môi trường biển là thể thống nhất, các ngành liên kết chặt chẽ và dễ tác động qua lại nhau',
          'Vì nước ta chỉ có duy nhất một tỉnh giáp biển',
          'Vì biển không có tài nguyên sinh vật',
          'Vì vận tải biển không cần đến cảng',
        ],
        correctIndex: 0,
        explanation: 'Phát triển tổng hợp giúp tối ưu hóa hạ tầng chung, phát huy hiệu quả giữa các ngành và tránh xung đột môi trường giữa du lịch, thủy sản và khai thác khoáng sản.',
      },
      {
        question: 'Nguồn năng lượng sạch mới đang có tiềm năng rất lớn trên vùng biển Việt Nam hiện nay là gì?',
        options: ['Than bùn', 'Điện gió ngoài khơi', 'Khí băng cháy trên núi', 'Thủy điện bậc thang'],
        correctIndex: 1,
        explanation: 'Với bờ biển dài và tốc độ gió biển mạnh, ổn định, điện gió ngoài khơi là hướng đột phá chiến lược trong chuyển dịch năng lượng xanh của Việt Nam.',
      },
    ],
  },
];

function IMG_TRANSPORT_FALLBACK_REF(): string {
  return IMG_SERVICE;
}
