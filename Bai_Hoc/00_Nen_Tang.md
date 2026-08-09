# BÀI HỌC 0 — CHUẨN BỊ NỀN TẢNG
### Thuộc Giai đoạn 0 trong Giáo trình Lục Nhâm Đại Độn

> *Ghi chú phạm vi: bài này triển khai chi tiết các mục 0.1 → 0.5 của Giai đoạn 0 trong `Giao_Trinh_Luc_Nham.md`. Các khái niệm thuộc Giai đoạn 1 trở đi (Địa Bàn, Nguyệt Tướng, Thiên Bàn, Tứ Khóa...) chỉ được nhắc tên để định hướng, không triển khai sâu — tránh học vượt cấp khi nền chưa vững.*

---

## Mục lục

- [0. Mục tiêu bài học](#0-muc-tieu-bai-hoc)
- [1. Kiến thức nền cần có trước (điều kiện tiên quyết)](#1-kien-thuc-nen-can-co-truoc-dieu-kien-tien-quyet)
- [2. Nội dung chi tiết](#2-noi-dung-chi-tiet)
  - [0.1. Thiên Can – Địa Chi](#01-thien-can-dia-chi)
  - [0.2. Ngũ Hành sinh khắc](#02-ngu-hanh-sinh-khac)
  - [0.3. Bát Quái và phương vị](#03-bat-quai-va-phuong-vi)
  - [0.4. Lịch pháp cơ bản](#04-lich-phap-co-ban)
  - [0.5. Tài liệu nền](#05-tai-lieu-nen)
- [3. Ví dụ minh họa từng bước (worked example)](#3-vi-du-minh-hoa-tung-buoc-worked-example)
  - [Bước 1 — Tính Can Chi Ngày bằng Phương pháp B (số ngày Julius)](#buoc-1-tinh-can-chi-ngay-bang-phuong-phap-b-so-ngay-julius)
  - [Bước 2 — Xác định Ngũ Hành, Âm Dương của Can Chi ngày vừa tính](#buoc-2-xac-dinh-ngu-hanh-am-duong-cua-can-chi-ngay-vua-tinh)
  - [Bước 3 — Xác định tiết khí hiện hành tại ngày 05/08/2026](#buoc-3-xac-dinh-tiet-khi-hien-hanh-tai-ngay-05082026)
  - [Bước 4 — Tính Can Chi Giờ cho giờ chiêm là giờ Ngọ, bằng Ngũ Thử Độn](#buoc-4-tinh-can-chi-gio-cho-gio-chiem-la-gio-ngo-bang-ngu-th)
  - [Bước 5 — Tổng hợp kết quả ví dụ](#buoc-5-tong-hop-ket-qua-vi-du)
- [4. Lỗi thường gặp & cách tránh](#4-loi-thuong-gap-cach-tranh)
- [5. Bảng đối chiếu trường phái](#5-bang-doi-chieu-truong-phai)
- [6. Bài tập thực hành](#6-bai-tap-thuc-hanh)
- [7. Đáp án / gợi ý kiểm tra bài tập](#7-dap-an-goi-y-kiem-tra-bai-tap)
- [8. Tiêu chí hoàn thành Giai đoạn 0 (checklist tự chấm)](#8-tieu-chi-hoan-thanh-giai-doan-0-checklist-tu-cham)
- [9. Tài liệu & nguồn tham khảo đã dùng để biên soạn bài này](#9-tai-lieu-nguon-tham-khao-da-dung-de-bien-soan-bai-nay)

---

<a id="0-muc-tieu-bai-hoc"></a>
## 0. Mục tiêu bài học

Sau khi hoàn thành bài học này, bạn có thể — **không cần tra cứu**:

1. Đọc thuộc lòng theo đúng thứ tự 10 Thiên Can và 12 Địa Chi.
2. Nói ngay Âm/Dương và Ngũ Hành của bất kỳ Can hoặc Chi nào được hỏi, trong vòng vài giây.
3. Nói ngay quan hệ tương sinh/tương khắc giữa hai hành bất kỳ trong Ngũ Hành.
4. Gọi tên 8 quái và phương vị Hậu Thiên Bát Quái của từng quái, không nhầm lẫn Đông/Tây/Nam/Bắc.
5. Tự tính được Can Chi của một Ngày bất kỳ (bằng ít nhất một trong hai phương pháp được dạy), và Can Chi của một Giờ chiêm bất kỳ trong ngày đó (bằng quy tắc Ngũ Thử Độn).
6. Phân biệt được "giờ chiêm" (giờ Chi, 12 giờ/ngày) với giờ hành chính, và quy đổi qua lại.
7. Biết tra và đọc đúng bảng 24 tiết khí — vì đây là nền để xác định Nguyệt Tướng ở Giai đoạn 1.

Đây là bài học **công cụ**, không phải bài học "triết lý". Mục tiêu không phải là hiểu sâu *tại sao* vũ trụ vận hành theo Âm Dương Ngũ Hành (đó là câu hỏi triết học Đạo gia, không phải trọng tâm ở đây), mà là đạt được **phản xạ thao tác** — giống như học bảng cửu chương trước khi học đại số. Nếu ở Giai đoạn 2–3 mà bạn còn phải dừng lại nhẩm "Ngọ là hành gì nhỉ", nghĩa là Giai đoạn 0 chưa xong, và mọi thứ học sau đó sẽ chậm và dễ sai gấp nhiều lần.

---

<a id="1-kien-thuc-nen-can-co-truoc-dieu-kien-tien-quyet"></a>
## 1. Kiến thức nền cần có trước (điều kiện tiên quyết)

Về mặt kỹ thuật, bài học này **không đòi hỏi bạn đã biết Tử Vi, Bát Tự, hay Kỳ Môn Độn Giáp trước đó**. Nó là điểm bắt đầu của Tam Thức nói chung. Tuy nhiên, để học hiệu quả, nên có:

- **Khả năng đọc chữ Hán Việt cơ bản** — không cần biết viết chữ Hán, nhưng cần quen mặt chữ và không bị "dị ứng" khi thấy các âm Hán Việt lạ (ví dụ: "Đằng Xà", "Câu Trần"...). Bài học này có ghi kèm chữ Hán nguyên gốc của Can/Chi/Quái để bạn làm quen dần, vì các cổ thư Lục Nhâm nguyên bản đều dùng chữ Hán.
- **Một cuốn lịch vạn niên** (bản giấy hoặc app) có ghi rõ tiết khí — dùng để **đối chiếu kết quả tự tính**, không dùng để thay thế việc tự tính. Nếu bạn tra app trước rồi mới học công thức, bạn sẽ không phát triển được phản xạ.
- **Phép tính cộng trừ và chia lấy dư (mod) ở mức cơ bản** — vì công thức tính Can Chi Ngày về bản chất là toán chia lấy dư trên chu kỳ 10 và chu kỳ 12. Không cần gì cao hơn lớp 6.
- **Không cần biết trước** Kinh Dịch, 64 quẻ, hay Ngũ hành nạp âm — những thứ đó **không** thuộc phạm vi Giai đoạn 0.

Nếu bạn đã học Tử Vi/Bát Tự trước đây, phần 0.1 và 0.2 sẽ chỉ là ôn lại — nhưng đừng bỏ qua, vì Lục Nhâm dùng lại đúng bộ Can Chi Ngũ Hành này làm nền, sai một chi tiết nhỏ ở đây sẽ kéo sai toàn bộ Tứ Khóa và Tam Truyền về sau (xem *Giai đoạn 1–2* trong giáo trình gốc).

---

<a id="2-noi-dung-chi-tiet"></a>
## 2. Nội dung chi tiết

<a id="01-thien-can-dia-chi"></a>
### 0.1. Thiên Can – Địa Chi

#### 2.1.1. Vì sao có Thiên Can và Địa Chi

Người Trung Hoa cổ dùng hai bộ ký hiệu tuần hoàn để đếm thời gian (ngày, tháng, năm, giờ) thay vì dùng số đếm tuyến tính vô hạn như lịch phương Tây:

- **Thiên Can (天干)** — nghĩa đen "cán/thân trời" — gồm **10 ký hiệu**, tượng trưng cho quy luật vận động của "khí Trời" (chu kỳ 10 ngày là "1 tuần" theo lối tính cổ, gọi là "Tuần").
- **Địa Chi (地支)** — nghĩa đen "nhánh đất" — gồm **12 ký hiệu**, tượng trưng cho "khí Đất" và gắn với chu kỳ 12 tháng/12 giờ trong ngày.

Khi ghép 1 Can với 1 Chi theo quy tắc **Dương phối Dương, Âm phối Âm** (không bao giờ Dương phối Âm), ta được các cặp gọi là **Can Chi** (ví dụ: Giáp Tý, Ất Sửu...). Vì 10 và 12 có ước số chung lớn nhất là 2, số tổ hợp hợp lệ không phải 10×12 = 120 mà là 10×12/2 = **60 tổ hợp**, lặp lại theo chu kỳ gọi là **Lục Thập Hoa Giáp (六十花甲)** — "60 Giáp hoa", vì tổ hợp đầu tiên và cũng là tên gọi cả chu kỳ là "Giáp Tý".

> **Cách nhớ:** Can đếm theo chu kỳ 10, Chi đếm theo chu kỳ 12 — cứ mỗi Ngày (hoặc Năm) trôi qua, cả Can và Chi đều nhích lên 1 vị trí, độc lập với nhau. Vì 10 và 12 lệch pha nhau, phải sau 60 lần mới có Can và Chi cùng "gặp lại nhau" ở đúng cặp ban đầu — giống hai bánh răng cỡ khác nhau ăn khớp nhau.

#### 2.1.2. 10 Thiên Can — bảng đầy đủ

| STT | Chữ Hán | Âm Hán Việt | Âm/Dương | Ngũ Hành |
|:---:|:---:|:---:|:---:|:---:|
| 1 | 甲 | Giáp | Dương | Mộc |
| 2 | 乙 | Ất | Âm | Mộc |
| 3 | 丙 | Bính | Dương | Hỏa |
| 4 | 丁 | Đinh | Âm | Hỏa |
| 5 | 戊 | Mậu | Dương | Thổ |
| 6 | 己 | Kỷ | Âm | Thổ |
| 7 | 庚 | Canh | Dương | Kim |
| 8 | 辛 | Tân | Âm | Kim |
| 9 | 壬 | Nhâm | Dương | Thủy |
| 10 | 癸 | Quý | Âm | Thủy |

**Cách nhớ Âm/Dương:** vị trí **lẻ** (1,3,5,7,9) = **Dương**; vị trí **chẵn** (2,4,6,8,10) = **Âm**. Chỉ cần thuộc đúng thứ tự 10 Can là suy ra được Âm Dương ngay, không cần học riêng.

**Cách nhớ Ngũ Hành:** cứ **2 Can liền nhau** hợp thành 1 hành, và thứ tự 5 hành đi đúng theo vòng tương sinh Mộc → Hỏa → Thổ → Kim → Thủy:
(Giáp, Ất) = Mộc → (Bính, Đinh) = Hỏa → (Mậu, Kỷ) = Thổ → (Canh, Tân) = Kim → (Nhâm, Quý) = Thủy.

Câu quyết truyền thống hay dùng: *"Giáp Ất Mộc, Bính Đinh Hỏa, Mậu Kỷ Thổ, Canh Tân Kim, Nhâm Quý Thủy."* — đọc thành nhịp như vè, lặp 20–30 lần trong 1–2 ngày là thuộc phản xạ.

#### 2.1.3. 12 Địa Chi — bảng đầy đủ

| STT | Chữ Hán | Âm Hán Việt | Con giáp | Âm/Dương | Ngũ Hành |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | 子 | Tý | Chuột | Dương | Thủy |
| 2 | 丑 | Sửu | Trâu | Âm | Thổ |
| 3 | 寅 | Dần | Hổ | Dương | Mộc |
| 4 | 卯 | Mão | Mèo/Thỏ | Âm | Mộc |
| 5 | 辰 | Thìn | Rồng | Dương | Thổ |
| 6 | 巳 | Tỵ | Rắn | Âm | Hỏa |
| 7 | 午 | Ngọ | Ngựa | Dương | Hỏa |
| 8 | 未 | Mùi | Dê | Âm | Thổ |
| 9 | 申 | Thân | Khỉ | Dương | Kim |
| 10 | 酉 | Dậu | Gà | Âm | Kim |
| 11 | 戌 | Tuất | Chó | Dương | Thổ |
| 12 | 亥 | Hợi | Lợn | Âm | Thủy |

**Cách nhớ Âm/Dương:** giống Thiên Can — vị trí **lẻ** (1,3,5,7,9,11: Tý, Dần, Thìn, Ngọ, Thân, Tuất) = **Dương**; vị trí **chẵn** (2,4,6,8,10,12: Sửu, Mão, Tỵ, Mùi, Dậu, Hợi) = **Âm**.

**Cách nhớ Ngũ Hành — đây là phần dễ nhầm nhất với người mới**, vì không đơn giản như Thiên Can (không phải "2 Chi liền nhau 1 hành"). Hãy nhớ theo **4 nhóm gắn với 4 mùa**, cộng thêm nhóm Thổ riêng:

- **Dần, Mão** (đầu và giữa mùa Xuân) → **Mộc**
- **Tỵ, Ngọ** (đầu và giữa mùa Hạ) → **Hỏa**
- **Thân, Dậu** (đầu và giữa mùa Thu) → **Kim**
- **Hợi, Tý** (đầu và giữa mùa Đông) → **Thủy**
- **Thìn, Tuất, Sửu, Mùi** (tháng cuối của mỗi mùa: cuối Xuân, cuối Hạ, cuối Thu, cuối Đông) → đều là **Thổ**

Lý do 4 chi Thìn Tuất Sửu Mùi đều thuộc Thổ: theo quan niệm Ngũ Hành cổ, Thổ không có mùa riêng mà "vượng" (mạnh) vào tháng cuối của cả 4 mùa còn lại — đóng vai trò trung gian chuyển giao giữa các mùa (nên nhóm 4 chi này còn gọi là **Tứ Mộ** hoặc **Tứ Khố**, nghĩa là "kho chứa" của 4 hành kia). Đây cũng là lý do trong 12 Địa Chi có tới 4 chi cùng mang hành Thổ trong khi 4 hành còn lại mỗi hành chỉ có 2 chi.

> ⚠️ **Lưu ý quan trọng:** Ngũ Hành của Địa Chi ở đây là hành "bản khí" dùng phổ biến nhất trong Lục Nhâm — Bát Tự — Tử Vi. Ở tầng kỹ thuật sâu hơn (không thuộc phạm vi Giai đoạn 0), mỗi Địa Chi thực ra còn chứa nhiều "Tàng Can" (Can ẩn bên trong) với hành khác nhau — ví dụ Dần tàng Giáp Mộc, Bính Hỏa, Mậu Thổ. Điều này thuộc phạm vi nâng cao, **chưa cần học ở đây** — chỉ cần nắm chắc bảng hành đơn (bản khí) ở trên là đủ cho Giai đoạn 0–2.

---

<a id="02-ngu-hanh-sinh-khac"></a>
### 0.2. Ngũ Hành sinh khắc

#### 2.2.1. Tương sinh (相生) — "cái này nuôi dưỡng, tạo ra cái kia"

| Chiều sinh | Diễn giải cổ truyền ("vì sao") |
|---|---|
| Mộc sinh Hỏa | Gỗ/cây khô là nhiên liệu đốt cháy thành lửa |
| Hỏa sinh Thổ | Lửa đốt vật chất thành tro tàn, tro trở thành đất |
| Thổ sinh Kim | Kim loại, khoáng chất được hình thành và khai thác từ trong lòng đất |
| Kim sinh Thủy | Kim loại nung nóng chảy thành thể lỏng; hoặc khí lạnh của Kim làm ngưng đọng thành nước |
| Thủy sinh Mộc | Nước tưới nuôi cây cối sinh trưởng |

Vòng tương sinh khép kín: **Mộc → Hỏa → Thổ → Kim → Thủy → (quay lại Mộc)**, không có điểm bắt đầu/kết thúc thật sự — học thuộc như một vòng tròn.

#### 2.2.2. Tương khắc (相剋) — "cái này chế ngự, áp chế cái kia"

| Chiều khắc | Diễn giải cổ truyền ("vì sao") |
|---|---|
| Mộc khắc Thổ | Rễ cây đâm xuyên, hút hết dưỡng chất của đất |
| Thổ khắc Thủy | Đất/đê đắp lên để ngăn, chặn dòng nước |
| Thủy khắc Hỏa | Nước dập tắt lửa |
| Hỏa khắc Kim | Lửa (lò rèn) nung chảy, uốn nắn kim loại |
| Kim khắc Mộc | Kim loại (rìu, cưa) chặt đốn cây cối |

**Mẹo nhớ nhanh mối liên hệ giữa tương sinh và tương khắc:** nếu đã thuộc vòng tương sinh Mộc→Hỏa→Thổ→Kim→Thủy→Mộc, thì **tương khắc chính là "cách 1 hành" trong vòng đó** — mỗi hành khắc hành đứng **sau 2 bước** theo chiều tương sinh (hay nói cách khác, khắc hành mà nó "nhảy cóc" qua một hành ở giữa): Mộc (bỏ qua Hỏa) → khắc Thổ; Thổ (bỏ qua Kim) → khắc Thủy; Thủy (bỏ qua Mộc) → khắc Hỏa; Hỏa (bỏ qua Thổ) → khắc Kim; Kim (bỏ qua Thủy) → khắc Mộc. Nếu vẽ 5 hành thành 1 ngũ giác đều, vòng tương sinh là đường nối các đỉnh liền kề (ngũ giác), còn vòng tương khắc là đường nối các đỉnh cách nhau 1 (ngôi sao 5 cánh) — đây là hình ảnh kinh điển hay gặp trong sách Ngũ Hành, giúp ghi nhớ trực quan cả hai vòng cùng lúc.

#### 2.2.3. Vì sao phải "phản xạ tức thì"

Ở Giai đoạn 2 (Tam Truyền), thao tác lặp đi lặp lại nhiều nhất là: nhìn 2 Can/Chi, hỏi "cái nào khắc cái nào, hay không khắc nhau". Việc rút Tam Truyền theo **Tặc Khắc Pháp** (cách phổ biến nhất) hoàn toàn dựa trên việc xác định nhanh, chính xác quan hệ sinh khắc giữa Thiên Bàn và Địa Bàn ở từng cung. Nếu ở bước này bạn phải dừng lại tính nhẩm 2–3 giây, luận một quẻ hoàn chỉnh sẽ mất rất nhiều thời gian và dễ nhầm dây chuyền (nhầm 1 chỗ sinh khắc → chọn sai Tam Truyền → luận sai từ gốc). Đây là lý do giáo trình gốc nhấn mạnh "phải phản xạ tức thì".

---

<a id="03-bat-quai-va-phuong-vi"></a>
### 0.3. Bát Quái và phương vị

#### 2.3.1. Tám quái là gì

Bát Quái (八卦) là 8 tổ hợp gồm 3 vạch (hào) xếp chồng, mỗi vạch là **Dương (vạch liền —)** hoặc **Âm (vạch đứt - -)**, tạo ra 2³ = 8 tổ hợp. Mỗi quái tượng trưng cho một hiện tượng tự nhiên gốc:

| Quái | Chữ Hán | Tượng | Ngũ Hành |
|---|:---:|---|---|
| Càn | 乾 | Trời | Kim |
| Khảm | 坎 | Nước | Thủy |
| Cấn | 艮 | Núi | Thổ |
| Chấn | 震 | Sấm | Mộc |
| Tốn | 巽 | Gió | Mộc |
| Ly | 離 | Lửa | Hỏa |
| Khôn | 坤 | Đất | Thổ |
| Đoài | 兌 | Đầm/Hồ | Kim |

Bát Quái có **hai cách sắp xếp phương vị khác nhau**, dễ gây nhầm lẫn nếu không phân biệt rõ:

- **Tiên Thiên Bát Quái** (Phục Hy Bát Quái) — thứ tự mang tính vũ trụ luận, biểu thị trật tự "trước khi trời đất hình thành" — Càn ở Nam, Khôn ở Bắc.
- **Hậu Thiên Bát Quái** (Văn Vương Bát Quái) — thứ tự mang tính ứng dụng thực tế, gắn với chu kỳ mùa và la bàn phong thủy — đây là bảng **được dùng trong Lục Nhâm cũng như đa số ứng dụng phong thủy/chiêm bốc thực hành**.

> ⚠️ **Giai đoạn 0 chỉ cần nắm Hậu Thiên Bát Quái.** Tiên Thiên Bát Quái thuộc phạm vi Kinh Dịch/Mai Hoa Dịch Số nâng cao hơn, không phải trọng tâm của Lục Nhâm nhập môn — nêu ở đây chỉ để bạn không nhầm lẫn khi đọc tài liệu và thấy hai bảng phương vị khác nhau.

#### 2.3.2. Hậu Thiên Bát Quái — bảng phương vị đầy đủ (Đây là bảng dùng chính)

| Quái | Phương vị | Số Lạc Thư (Hà Đồ Lạc Thư) |
|---|:---:|:---:|
| Khảm (坎) | **Bắc** | 1 |
| Khôn (坤) | **Tây Nam** | 2 |
| Chấn (震) | **Đông** | 3 |
| Tốn (巽) | **Đông Nam** | 4 |
| *(Trung cung)* | *Giữa* | *5* |
| Càn (乾) | **Tây Bắc** | 6 |
| Đoài (兌) | **Tây** | 7 |
| Cấn (艮) | **Đông Bắc** | 8 |
| Ly (離) | **Nam** | 9 |

**Câu quyết dễ nhớ (đọc theo 4 hướng chính trước, rồi 4 hướng phụ sau):**

*"Ly Nam, Khảm Bắc, Chấn Đông, Đoài Tây — bốn hướng chính. Càn Tây Bắc, Khôn Tây Nam, Cấn Đông Bắc, Tốn Đông Nam — bốn hướng góc."*

**Cách nhớ có căn cứ (không học vẹt):** phương vị của mỗi quái ở Hậu Thiên Bát Quái **khớp với chính Ngũ Hành của quái đó và Ngũ Hành của phương vị** — đây là điểm rất hữu ích để tự kiểm tra khi quên:
- Ly = Hỏa → đặt ở phương **Nam** (Nam thuộc Hỏa).
- Khảm = Thủy → đặt ở phương **Bắc** (Bắc thuộc Thủy).
- Chấn, Tốn = Mộc → đặt ở phương **Đông** và **Đông Nam** (Đông thuộc Mộc).
- Càn, Đoài = Kim → đặt ở phương **Tây Bắc** và **Tây** (Tây thuộc Kim).
- Khôn, Cấn = Thổ → đặt ở 2 góc còn lại **Tây Nam** và **Đông Bắc** (Thổ không có phương chính riêng, nằm ở các góc giao mùa — giống hệt lý do Thìn Tuất Sửu Mùi đều là Thổ ở mục 0.1).

Nếu bạn nhớ chắc Ngũ Hành-phương vị cơ bản (Đông=Mộc, Nam=Hỏa, Tây=Kim, Bắc=Thủy, Trung ương=Thổ — vốn đã quen thuộc nếu học qua Ngũ Hành cơ bản), bạn có thể **suy ra lại** gần như toàn bộ bảng Hậu Thiên Bát Quái mà không cần học vẹt, chỉ cần nhớ thêm quy tắc "quái Thổ (Khôn, Cấn) nằm ở góc, không nằm ở hướng chính".

> ⚠️ **Điểm dễ gây rối khi tra hình vẽ:** la bàn/sơ đồ Bát Quái truyền thống Trung Hoa – Việt Nam thường **vẽ Nam ở trên, Bắc ở dưới** (ngược với bản đồ hiện đại phương Tây luôn để Bắc ở trên). Khi bạn tra một hình Bát Quái trên mạng hoặc trong sách cổ mà thấy Ly (Nam) nằm ở phía trên cùng, đó không phải lỗi — đó là quy ước truyền thống. Hãy xác nhận quy ước của mỗi hình trước khi đọc phương vị, tránh bị đảo ngược Nam–Bắc.

---

<a id="04-lich-phap-co-ban"></a>
### 0.4. Lịch pháp cơ bản

Đây là phần **kỹ thuật quan trọng nhất** của Giai đoạn 0, vì sai sót ở đây (tính sai Can Chi Ngày/Giờ, hoặc xác định sai tiết khí) sẽ khiến toàn bộ lá số Lục Nhâm dựng sai ngay từ gốc — không có cách nào "sửa lại" ở các bước sau.

#### 2.4.1. Vì sao Lục Nhâm không dùng lịch âm thông thường để lấy Nguyệt Tướng

Âm lịch Việt Nam/Trung Hoa truyền thống chia tháng theo **chu kỳ Mặt Trăng** (từ ngày Sóc/không trăng này đến ngày Sóc kế tiếp, ~29,5 ngày), nên "ngày 1 tháng 6 âm lịch" của các năm khác nhau có thể rơi vào các thời điểm rất khác nhau trong chu kỳ Mặt Trời (có năm cần thêm tháng nhuận để bù). Trong khi đó, **tiết khí** được tính hoàn toàn theo vị trí biểu kiến của Mặt Trời trên vòng hoàng đạo (kinh độ Mặt Trời — Solar longitude), nên nó phản ánh đúng và ổn định sự vận động thời tiết/mùa vụ qua các năm.

Vì Nguyệt Tướng (thần tướng gắn với "tháng" trong Lục Nhâm — sẽ học kỹ ở Giai đoạn 1) biểu thị vị trí Mặt Trời tại thời điểm chiêm quẻ, nó **phải lấy theo tiết khí (lịch Mặt Trời)**, không lấy theo ngày âm lịch (lịch Mặt Trăng). Đây là lý do bảng 24 tiết khí là kiến thức bắt buộc ở Giai đoạn 0, dù bạn không dùng âm lịch trong suốt quá trình học Lục Nhâm.

#### 2.4.2. Bảng đầy đủ 24 tiết khí

24 tiết khí chia đều vòng hoàng đạo (360°) thành 24 phần, mỗi phần 15°, cách nhau trung bình khoảng 15 ngày. Ngày dương lịch tương ứng **có thể lệch 1 ngày (đôi khi 2 ngày ở các mốc đặc biệt) giữa các năm khác nhau**, vì năm dương lịch (365 hoặc 366 ngày) không chia hết cho 24 — do đó bảng dưới đây chỉ cho **khoảng ngày gần đúng**, luôn cần đối chiếu lịch vạn niên của đúng năm đang xét để lấy giờ/phút chính xác.

| # | Tiết khí | Chữ Hán | Khoảng ngày dương lịch (gần đúng) | Ý nghĩa mùa vụ |
|:---:|---|:---:|:---:|---|
| 1 | Lập Xuân | 立春 | 4–5/2 | Bắt đầu mùa Xuân |
| 2 | Vũ Thủy | 雨水 | 18–19/2 | Mưa ẩm bắt đầu nhiều |
| 3 | Kinh Trập | 驚蟄 | 5–6/3 | Sâu bọ tỉnh giấc |
| 4 | Xuân Phân | 春分 | 20–21/3 | Giữa Xuân, ngày đêm bằng nhau |
| 5 | Thanh Minh | 清明 | 4–5/4 | Trời trong sáng |
| 6 | Cốc Vũ | 穀雨 | 20–21/4 | Mưa rào giúp lúa nảy mầm |
| 7 | Lập Hạ | 立夏 | 5–6/5 | Bắt đầu mùa Hạ |
| 8 | Tiểu Mãn | 小滿 | 21–22/5 | Lúa bắt đầu chắc hạt |
| 9 | Mang Chủng | 芒種 | 5–6/6 | Mùa gieo hạt có râu (lúa, mạch) |
| 10 | Hạ Chí | 夏至 | 21–22/6 | Giữa Hạ, ngày dài nhất năm |
| 11 | Tiểu Thử | 小暑 | 7–8/7 | Bắt đầu nóng |
| 12 | Đại Thử | 大暑 | 22–23/7 | Nóng cực điểm |
| 13 | Lập Thu | 立秋 | 7–8/8 | Bắt đầu mùa Thu |
| 14 | Xử Thử | 處暑 | 23–24/8 | Chấm dứt nóng |
| 15 | Bạch Lộ | 白露 | 7–8/9 | Sương trắng xuất hiện |
| 16 | Thu Phân | 秋分 | 23–24/9 | Giữa Thu, ngày đêm bằng nhau |
| 17 | Hàn Lộ | 寒露 | 8–9/10 | Sương lạnh |
| 18 | Sương Giáng | 霜降 | 23–24/10 | Sương muối xuất hiện |
| 19 | Lập Đông | 立冬 | 7–8/11 | Bắt đầu mùa Đông |
| 20 | Tiểu Tuyết | 小雪 | 22–23/11 | Bắt đầu có tuyết (vùng ôn đới) |
| 21 | Đại Tuyết | 大雪 | 7–8/12 | Tuyết dày |
| 22 | Đông Chí | 冬至 | 21–22/12 | Giữa Đông, đêm dài nhất năm |
| 23 | Tiểu Hàn | 小寒 | 5–6/1 | Bắt đầu rét |
| 24 | Đại Hàn | 大寒 | 20–21/1 | Rét cực điểm |

> Ghi chú kỹ thuật: 24 tiết khí được chia thành 2 loại xen kẽ — **"Tiết"** (12 mốc lẻ trong bảng: Lập Xuân, Kinh Trập, Thanh Minh...) và **"Trung khí"** (12 mốc chẵn: Vũ Thủy, Xuân Phân, Cốc Vũ...). Trong bảng Nguyệt Tướng ở Giai đoạn 1 của giáo trình gốc, mỗi "tháng Nguyệt Tướng" được tính bắt đầu từ một **Trung khí** và kết thúc trước Trung khí kế tiếp (ví dụ "Đại Thử → Lập Thu" là cách viết tắt cho khoảng từ Trung khí Đại Thử đến hết Tiết Lập Thu, trước khi tới Trung khí Xử Thử). Việc dựng Nguyệt Tướng đầy đủ thuộc Giai đoạn 1 — ở đây bạn chỉ cần thuộc bảng 24 tiết khí và biết tra đúng tiết khí hiện hành cho một ngày cho trước.

#### 2.4.3. Can Chi của Ngày — hai phương pháp tính

**Phương pháp A — Đếm từ một mốc đã biết (khuyến nghị cho người mới, làm được bằng tay)**

Nguyên lý: chu kỳ Can Chi Ngày lặp lại sau đúng 60 ngày (Lục Thập Hoa Giáp). Nếu bạn biết chắc Can Chi của **một ngày bất kỳ** (gọi là ngày mốc — có thể lấy từ lịch vạn niên, hoặc từ ví dụ đã được kiểm chứng trong bài học này ở mục 3), bạn có thể suy ra Can Chi của bất kỳ ngày nào khác bằng cách:

1. Đếm số ngày chênh lệch **N** giữa ngày cần tính và ngày mốc (ngày sau mốc thì N dương, ngày trước mốc thì N âm).
2. Can mới = đếm tới từ Can mốc, tiến **N vị trí** trong vòng lặp 10 Can (nếu N âm thì lùi lại).
3. Chi mới = đếm tới từ Chi mốc, tiến **N vị trí** trong vòng lặp 12 Chi (nếu N âm thì lùi lại).

Đây thực chất là phép cộng modulo (chia lấy dư) nhưng làm bằng tay qua việc "đếm ngón tay" trên vòng tròn 10 Can và vòng tròn 12 Chi — cách làm này giống hệt cách các thầy Lục Nhâm cổ truyền thao tác khi chưa có máy tính.

**Phương pháp B — Công thức số ngày Julius (Julian Day Number), chặt chẽ hơn, phù hợp khi đối chiếu bằng công cụ**

Số ngày Julius (ký hiệu N) là số thứ tự ngày liên tục, đếm không ngắt quãng từ một mốc thiên văn cổ (trưa ngày 1/1/4713 TCN theo lịch Julius) — đây là hệ đếm ngày chuẩn dùng trong thiên văn học và trong các thuật toán chuyển đổi âm-dương lịch (ví dụ thuật toán của nhà nghiên cứu Hồ Ngọc Đức, được dùng rộng rãi trong các phần mềm lịch Việt Nam). Với N là số ngày Julius của ngày cần tính:

- **Thiên Can:** lấy số dư của phép chia **(N + 9) : 10** → số dư 0 = Giáp, 1 = Ất, 2 = Bính, 3 = Đinh, 4 = Mậu, 5 = Kỷ, 6 = Canh, 7 = Tân, 8 = Nhâm, 9 = Quý.
- **Địa Chi:** lấy số dư của phép chia **(N + 1) : 12** → số dư 0 = Tý, 1 = Sửu, 2 = Dần, 3 = Mão, 4 = Thìn, 5 = Tỵ, 6 = Ngọ, 7 = Mùi, 8 = Thân, 9 = Dậu, 10 = Tuất, 11 = Hợi.

Việc tự tính N (số ngày Julius) từ một ngày dương lịch bất kỳ đòi hỏi một công thức thiên văn riêng (xử lý cả năm nhuận) — công thức này **có thể tra bằng công cụ chuyển đổi ngày Julius trực tuyến**, hoặc dùng công thức đầy đủ nêu ở mục 3 (ví dụ minh họa) nếu bạn muốn tự tay tính trọn vẹn. Với Giai đoạn 0, việc quan trọng là **hiểu và làm được Phương pháp A**; Phương pháp B nên coi là cách "hiểu bản chất toán học" và cách đối chiếu kết quả khi dùng phần mềm, đúng như tinh thần "hiểu logic tính, không chỉ tra bảng" mà giáo trình gốc yêu cầu.

#### 2.4.4. Can Chi của Giờ — quy tắc "Ngũ Thử Độn" (五鼠遁)

**Ngũ Thử Độn** (nghĩa đen: "phép độn 5 con chuột" — vì giờ Tý đầu tiên trong ngày luôn gắn với con Chuột) là quy tắc suy ra Can của Giờ dựa vào Can của Ngày. Nguyên lý: mỗi ngày có 12 giờ Chi (Tý → Hợi), Chi của giờ luôn cố định theo khung giờ (xem bảng ở mục 2.4.5), chỉ có **Can của giờ Tý đầu ngày là thay đổi tùy theo Can của Ngày hôm đó** — sau đó Can của các giờ tiếp theo cứ nối tiếp tuần tự.

**Bảng gốc (khởi Can giờ Tý theo Can ngày):**

| Can Ngày | Can của giờ Tý (giờ đầu ngày) |
|---|:---:|
| Giáp hoặc Kỷ | **Giáp** Tý |
| Ất hoặc Canh | **Bính** Tý |
| Bính hoặc Tân | **Mậu** Tý |
| Đinh hoặc Nhâm | **Canh** Tý |
| Mậu hoặc Quý | **Nhâm** Tý |

**Câu phú gốc chữ Hán** (thường gặp trong các sách Tử Bình/Lục Nhâm cổ, giúp ghi nhớ bảng trên):

> 甲己還加甲 (Giáp Kỷ hoàn gia Giáp)
> 乙庚丙作初 (Ất Canh Bính tác sơ)
> 丙辛從戊起 (Bính Tân tòng Mậu khởi)
> 丁壬庚子居 (Đinh Nhâm Canh Tý cư)
> 戊癸何方發 (Mậu Quý hà phương phát)
> 壬子是真途 (Nhâm Tý thị chân đồ)

Sau khi xác định được Can Chi giờ Tý, các giờ tiếp theo trong ngày (Sửu, Dần, Mão...) chỉ cần **đếm tiếp tuần tự** cả Can lẫn Chi theo đúng thứ tự Lục Thập Hoa Giáp — hoàn toàn giống cách đếm ngày ở mục 2.4.3 (Phương pháp A), chỉ khác đơn vị đếm là "giờ Chi" thay vì "ngày".

**Cách nhớ nhanh bảng khởi Can giờ Tý (mẹo tính nhẩm không cần thuộc bảng):** lấy số thứ tự của Can Ngày (Giáp=1... Quý=10), nếu Can ngày thuộc nhóm 1–5 (Giáp, Ất, Bính, Đinh, Mậu) thì Can giờ Tý = (số thứ tự Can ngày × 2) − 1; nếu Can ngày thuộc nhóm 6–10 (Kỷ, Canh, Tân, Nhâm, Quý) thì trừ đi 5 trước rồi áp dụng công thức như nhóm 1–5. Ví dụ: Canh là Can thứ 7 → nhóm 6-10 → 7−5=2 (tức "vị trí thứ 2" trong nhóm, giống Ất) → Can giờ Tý = 2×2−1 = 3 = Bính. Khớp với bảng (Ất hoặc Canh → Bính Tý). Nếu công thức này gây rối hơn là giúp ích, cứ học thuộc trực tiếp bảng 5 dòng ở trên — với người mới, cách học thuộc trực tiếp thường nhanh hơn.

#### 2.4.5. Giờ chiêm (giờ Chi) và giờ hành chính — phân biệt và quy đổi

**Giờ chiêm** (còn gọi là "giờ Thiên văn" hoặc đơn giản là "giờ Chi") là cách chia 1 ngày đêm thành **12 khung giờ**, mỗi khung ứng với 1 Địa Chi, mỗi khung dài **2 giờ đồng hồ hiện đại**. Đây là đơn vị thời gian dùng để lập quẻ Lục Nhâm ("giờ chiêm" = thời điểm bạn gieo quẻ/đặt câu hỏi) — khác với "giờ hành chính" (giờ trên đồng hồ, chia ngày thành 24 giờ theo múi giờ chuẩn quốc gia).

| Giờ Chi | Khung giờ hành chính (giờ:phút) |
|:---:|:---:|
| Tý | 23:00 – 00:59 |
| Sửu | 01:00 – 02:59 |
| Dần | 03:00 – 04:59 |
| Mão | 05:00 – 06:59 |
| Thìn | 07:00 – 08:59 |
| Tỵ | 09:00 – 10:59 |
| Ngọ | 11:00 – 12:59 |
| Mùi | 13:00 – 14:59 |
| Thân | 15:00 – 16:59 |
| Dậu | 17:00 – 18:59 |
| Tuất | 19:00 – 20:59 |
| Hợi | 21:00 – 22:59 |

**Quy đổi:** để biết một thời điểm giờ hành chính bất kỳ (ví dụ 14h30) rơi vào giờ chiêm nào, chỉ cần tra khung chứa nó trong bảng trên (14h30 → giờ Mùi).

**Điểm kỹ thuật cần lưu ý (mức độ nâng cao, nhưng nên biết để tránh sai số):**

1. **Giờ Tý bắc cầu qua nửa đêm (23:00 → 00:59):** đây là khung giờ duy nhất "cắt ngang" lằn ranh đổi ngày dương lịch. Việc quyết định 23:00–23:59 tính vào **ngày hôm đó** hay **ngày hôm sau** khi tính Can Chi Ngày là điểm **có khác biệt giữa các trường phái** — xem bảng đối chiếu ở mục 5.
2. **Giờ hành chính Việt Nam là giờ múi (UTC+7), thống nhất toàn quốc**, không phải giờ Mặt Trời thực tại từng địa phương. Giờ Mặt Trời thực (Mặt Trời lên đúng đỉnh đầu = chính Ngọ thật) phụ thuộc **kinh độ địa lý chính xác của nơi chiêm quẻ**, và còn lệch thêm do quỹ đạo Trái Đất không tròn tuyệt đối (hiệu ứng gọi là "phương trình thời gian" — Equation of Time — dao động khoảng **−16 đến +14 phút** trong năm tùy thời điểm). Nói cách khác, "12:00 trưa theo đồng hồ" và "giờ Ngọ chính theo Mặt Trời thực" hầu như không bao giờ trùng khít tuyệt đối, có thể lệch vài chục phút.
3. **Trong thực hành phổ thông**, đa số người học Lục Nhâm **dùng trực tiếp giờ hành chính theo bảng trên**, coi đó là giờ chiêm — vì độ lệch do kinh độ/phương trình thời gian thường không đủ lớn để đẩy sang khung giờ Chi khác (mỗi khung rộng 2 giờ = 120 phút, trong khi độ lệch tối đa chỉ khoảng 30–45 phút ở Việt Nam). Chỉ khi thời điểm chiêm quẻ **rơi sát ranh giới giữa 2 khung giờ** (ví dụ 12h58, sát ranh Ngọ/Mùi) thì mới cần cân nhắc hiệu chỉnh theo giờ Mặt Trời thực.

---

<a id="05-tai-lieu-nen"></a>
### 0.5. Tài liệu nền

Giáo trình gốc chỉ khuyến nghị nhẹ mục này ("không bắt buộc nhưng giúp phản xạ nhanh hơn"), và bài học này giữ đúng tinh thần đó — không mở rộng thành yêu cầu bắt buộc:

- **Sách nhập môn Ngũ Hành / Bát Tự cơ bản** (ví dụ dòng sách "Manh phái Bát Tự nhập môn" được nêu trong giáo trình gốc) — giúp bạn gặp lại bộ Can Chi Ngũ Hành trong một ngữ cảnh khác (lá số Bát Tự), củng cố phản xạ đã học ở đây.
- **Lịch vạn niên giấy hoặc app có ghi tiết khí chính xác đến giờ/phút** — bắt buộc phải có khi bước sang Giai đoạn 1 (dựng Nguyệt Tướng), nhưng nên làm quen giao diện của nó ngay từ bây giờ.
- Bài học này **tự nó đã cung cấp đủ dữ liệu gốc** (bảng Can Chi, bảng tiết khí, quy tắc Ngũ Thử Độn) để hoàn thành Giai đoạn 0 mà không bắt buộc phải có thêm sách ngoài — các tài liệu trên chỉ mang tính bổ trợ.

---

<a id="3-vi-du-minh-hoa-tung-buoc-worked-example"></a>
## 3. Ví dụ minh họa từng bước (worked example)

Chọn ngày cụ thể: **Thứ Tư, ngày 05/08/2026 (dương lịch)**, giờ chiêm là **giờ Ngọ** (11:00–12:59).

> Toàn bộ Can Chi Ngày dùng trong ví dụ này đã được đối chiếu chéo với ít nhất 2 nguồn lịch vạn niên trực tuyến độc lập, và kiểm tra lại bằng công thức số ngày Julius (mục 2.4.3 – Phương pháp B) — xem chi tiết nguồn ở mục 9.

<a id="buoc-1-tinh-can-chi-ngay-bang-phuong-phap-b-so-ngay-julius"></a>
### Bước 1 — Tính Can Chi Ngày bằng Phương pháp B (số ngày Julius)

**1a. Tính số ngày Julius (N) của ngày 05/08/2026** bằng công thức thiên văn chuẩn (Fliegel & Van Flandern), với `year=2026, month=8, day=5`:

```
a = floor((14 − month) / 12) = floor((14−8)/12) = floor(6/12) = 0
y = year + 4800 − a = 2026 + 4800 − 0 = 6826
m = month + 12a − 3 = 8 + 0 − 3 = 5

N = day + floor((153m + 2)/5) + 365y + floor(y/4) − floor(y/100) + floor(y/400) − 32045
  = 5 + floor((153×5+2)/5) + 365×6826 + floor(6826/4) − floor(6826/100) + floor(6826/400) − 32045
  = 5 + floor(767/5) + 2.491.490 + 1.706 − 68 + 17 − 32045
  = 5 + 153 + 2.491.490 + 1.706 − 68 + 17 − 32045
  = 2.461.258
```

**1b. Áp dụng công thức Can Chi:**

```
Can: (N + 9) mod 10 = (2.461.258 + 9) mod 10 = 2.461.267 mod 10 = 7  →  dư 7 = Tân
Chi: (N + 1) mod 12 = (2.461.258 + 1) mod 12 = 2.461.259 mod 12 = 11 →  dư 11 = Hợi
```

→ **Ngày 05/08/2026 = ngày Tân Hợi (辛亥)**.

**1c. Đối chiếu:** tra độc lập trên 2 nguồn lịch vạn niên trực tuyến (baoquocte.vn, thuvienphapluat.vn – mục "âm lịch hôm nay") đều cho kết quả **ngày Tân Hợi**, khớp hoàn toàn với kết quả tính tay ở trên. Âm lịch tương ứng: 23/6 (âm lịch, năm Bính Ngọ).

<a id="buoc-2-xac-dinh-ngu-hanh-am-duong-cua-can-chi-ngay-vua-tinh"></a>
### Bước 2 — Xác định Ngũ Hành, Âm Dương của Can Chi ngày vừa tính

Tra bảng mục 2.1.2 và 2.1.3: **Tân** = Âm, Kim. **Hợi** = Âm, Thủy. (Ghi chú: Can và Chi của cùng 1 ngày không bắt buộc phải cùng Ngũ Hành — ở đây Tân là Kim, Hợi là Thủy, đây là quan hệ Kim sinh Thủy, một tổ hợp "tương sinh" giữa Can và Chi trong ngày, được một số nguồn lịch vạn niên gọi là ngày "Thiên Can sinh Địa Chi" — thuộc diện phụ trợ, không phải trọng tâm Giai đoạn 0, chỉ nêu để bạn thấy ứng dụng thực tế của việc thuộc bảng Ngũ Hành).

<a id="buoc-3-xac-dinh-tiet-khi-hien-hanh-tai-ngay-05082026"></a>
### Bước 3 — Xác định tiết khí hiện hành tại ngày 05/08/2026

Tra bảng 24 tiết khí (mục 2.4.2) đối chiếu với lịch vạn niên chính xác đến giờ/phút của đúng năm 2026:

- **Đại Thử**: bắt đầu 02:13 ngày 23/07/2026
- **Lập Thu**: bắt đầu 18:41 ngày 07/08/2026

Vì 05/08/2026 nằm sau thời điểm Đại Thử (23/7) và trước thời điểm Lập Thu (18:41 ngày 7/8), nên **tiết khí hiện hành tại ngày 05/08/2026 là Đại Thử** (đang trong khoảng Đại Thử → Lập Thu).

*(Kết nối với Giai đoạn 1 — chỉ để định hướng, không triển khai ở đây: theo bảng Nguyệt Tướng của giáo trình gốc, khoảng "Đại Thử → Lập Thu" tương ứng Nguyệt Tướng **Ngọ (Thắng Quang)**. Việc dùng Nguyệt Tướng này để dựng Thiên Bàn sẽ học ở Giai đoạn 1, chưa cần làm ở Giai đoạn 0.)*

<a id="buoc-4-tinh-can-chi-gio-cho-gio-chiem-la-gio-ngo-bang-ngu-th"></a>
### Bước 4 — Tính Can Chi Giờ cho giờ chiêm là giờ Ngọ, bằng Ngũ Thử Độn

Can của Ngày là **Tân** → tra bảng Ngũ Thử Độn (mục 2.4.4): "Bính hoặc Tân → giờ Tý là **Mậu** Tý".

Đếm tiếp tuần tự Can và Chi từ Mậu Tý cho tới giờ Ngọ (đếm 6 bước: Tý→Sửu→Dần→Mão→Thìn→Tỵ→Ngọ, tức giờ Ngọ đứng sau giờ Tý đúng 6 vị trí):

| Giờ Chi | Tý | Sửu | Dần | Mão | Thìn | Tỵ | **Ngọ** |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Can (đếm tiếp từ Mậu) | Mậu | Kỷ | Canh | Tân | Nhâm | Quý | **Giáp** |

→ **Giờ Ngọ ngày Tân Hợi = giờ Giáp Ngọ (甲午)**.

*(Kiểm tra nhanh bằng công thức mod: Can Mậu có số thứ tự 5 (1-based); đếm tiến 6 bước: (5−1+6) mod 10 + 1 = 10 mod 10 + 1 = 0+1 = 1 → Can số 1 = Giáp. Khớp kết quả đếm tay ở trên.)*

<a id="buoc-5-tong-hop-ket-qua-vi-du"></a>
### Bước 5 — Tổng hợp kết quả ví dụ

| Thành phần | Kết quả |
|---|---|
| Ngày dương lịch | Thứ Tư, 05/08/2026 |
| Ngày âm lịch | 23/6 (năm Bính Ngọ) |
| Can Chi Ngày | **Tân Hợi** (Kim – Thủy) |
| Tiết khí hiện hành | **Đại Thử** (23/7 – 07/8/2026) |
| Giờ chiêm | Giờ Ngọ (11:00 – 12:59) |
| Can Chi Giờ | **Giáp Ngọ** (Mộc – Hỏa) |

---

<a id="4-loi-thuong-gap-cach-tranh"></a>
## 4. Lỗi thường gặp & cách tránh

| # | Lỗi thường gặp | Vì sao xảy ra | Cách tránh |
|:---:|---|---|---|
| 1 | Nhầm hành của Địa Chi Thìn/Tuất/Sửu/Mùi — tưởng chúng cùng hành với 2 Chi cùng "mùa" (ví dụ tưởng Thìn là Mộc vì đứng cạnh Dần Mão) | Học vẹt theo nhóm mùa mà không nhớ quy tắc "4 chi cuối mùa luôn là Thổ" | Học đúng thứ tự: chỉ 2 Chi **đầu và giữa** mỗi mùa (Dần Mão, Tỵ Ngọ, Thân Dậu, Hợi Tý) mang hành của mùa đó; 4 Chi **cuối mùa** (Thìn Tuất Sửu Mùi) luôn là Thổ, không ngoại lệ |
| 2 | Nhầm phương vị Bát Quái Tiên Thiên với Hậu Thiên (ví dụ nhớ nhầm Càn ở Nam vì lẫn sang bảng Tiên Thiên) | Hai bảng phương vị khác nhau hoàn toàn, nhiều tài liệu không ghi rõ đang nói bảng nào | Luôn hỏi rõ "đây là Tiên Thiên hay Hậu Thiên" trước khi dùng; Lục Nhâm dùng **Hậu Thiên** |
| 3 | Đọc sai chiều Nam–Bắc khi tra hình vẽ Bát Quái cổ (vì hình vẽ truyền thống để Nam ở trên) | Quen mắt với bản đồ hiện đại (Bắc luôn ở trên) | Luôn xác nhận quy ước của hình trước khi đọc; ưu tiên nhớ bảng chữ (không phụ thuộc hình) |
| 4 | Tính sai Can Chi Ngày khi thời điểm gần nửa đêm (23:00–23:59), do không rõ tính vào ngày cũ hay ngày mới | Giờ Tý bắc cầu qua điểm đổi ngày dương lịch, và các trường phái xử lý khác nhau (xem mục 5) | Xác định rõ mình theo trường phái nào **trước khi tính**, ghi chú lại lựa chọn này để nhất quán xuyên suốt quá trình học/hành nghề |
| 5 | Nhầm chiều đếm khi suy Can Chi Giờ — đếm lùi thay vì đếm tiến, hoặc quên giờ Tý là điểm khởi đầu | Thao tác đếm tuần tự dễ nhầm khi làm nhanh, đặc biệt lúc mới luyện tập | Luôn viết ra đủ chuỗi 12 Chi kèm Can tương ứng như Bước 4 trong ví dụ, không đếm nhẩm trong đầu khi chưa thành thạo |
| 6 | Nhầm Can Chi của **Ngày** với Can Chi của **Năm hoặc Tháng** khi tra lịch vạn niên (một trang lịch thường hiển thị cả 3: Năm - Tháng - Ngày cạnh nhau) | Đọc lướt, lấy nhầm dòng | Luôn xác định rõ mình cần lấy đúng dòng "Ngày" (Nhật Can Chi) — đây là dữ liệu duy nhất cần cho việc dựng Tứ Khóa ở Giai đoạn 1 |
| 7 | Lấy tiết khí theo **ngày** thay vì theo **giờ/phút chính xác** khi ngày chiêm quẻ trùng đúng ngày chuyển tiết khí | Bảng tiết khí phổ thông chỉ ghi "ngày", trong khi thời điểm chuyển tiết thực tế là một giờ/phút cụ thể trong ngày đó | Khi ngày chiêm quẻ là đúng ngày có tiết khí chuyển giao, phải tra lịch vạn niên ghi rõ giờ/phút chuyển tiết, so với giờ chiêm quẻ thực tế để xác định đang thuộc tiết khí cũ hay mới |
| 8 | Cho rằng giờ hành chính trên đồng hồ luôn đúng là giờ chiêm mà không cân nhắc sai số Mặt Trời thực | Đa số tài liệu phổ thông bỏ qua chi tiết này vì sai số nhỏ | Chỉ cần lưu ý khi thời điểm chiêm quẻ nằm **sát ranh giới 2 khung giờ Chi** (trong vòng ±30 phút quanh mốc chẵn giờ lẻ) — khi đó nên hỏi lại người chiêm quẻ giờ chính xác hơn hoặc thận trọng khi luận |

---

<a id="5-bang-doi-chieu-truong-phai"></a>
## 5. Bảng đối chiếu trường phái

Giai đoạn 0 là phần "nền toán học/lịch pháp", nên phần lớn nội dung là **cốt lõi bất biến** (bảng Can Chi, Ngũ Hành, công thức Julian Day đều là quy ước toán học/thiên văn thống nhất, không có "trường phái" khác nhau thật sự). Tuy nhiên có một số điểm áp dụng thực hành **có khác biệt ghi nhận được giữa các nguồn**:

| Điểm khác biệt | Quan điểm A | Quan điểm B | Ghi chú |
|---|---|---|---|
| Giờ Tý (23:00–00:59) tính vào ngày nào khi tính Can Chi Ngày | **"Tý muộn/Dạ Tý"**: toàn bộ giờ Tý (23:00–00:59) được tính là giờ đầu tiên của **ngày hôm sau** — cách này được nhiều phần mềm lập trình tự động (kể cả một số công cụ lập lá số Tử Vi phổ biến) áp dụng vì đơn giản hóa: ngày đổi đúng lúc 23:00 | **"Tý sớm/muộn tách đôi"**: chia đôi giờ Tý — khoảng 23:00–23:59 ("Tý sớm/Tảo Tý") vẫn tính vào **ngày hôm trước**, chỉ khoảng 00:00–00:59 ("Tý muộn") mới sang **ngày hôm sau**, đúng theo thời điểm đổi ngày dương lịch thực tế lúc 00:00 | Một số sách cổ (như chú giải trong *Tử Vi Đẩu Số* của Vân Đằng Thái Thứ Lang) dùng quan điểm B; nhiều công cụ tự động online lại mặc định quan điểm A. **Chưa tìm thấy tài liệu Lục Nhâm chuyên biệt nêu rõ lập trường của môn này riêng** — người học nên hỏi rõ quy ước của người/nguồn mình theo học và giữ nhất quán |
| Có hiệu chỉnh giờ Mặt Trời thực (theo kinh độ địa phương + phương trình thời gian) khi xác định giờ chiêm hay không | **Không hiệu chỉnh**: dùng thẳng giờ hành chính (múi giờ quốc gia) chia đều 12 khung 2 tiếng — đây là cách phổ biến trong thực hành đại trà | **Có hiệu chỉnh**: quy đổi sang giờ Mặt Trời thực tại đúng kinh độ nơi chiêm quẻ trước khi xác định giờ Chi — cách này gần với cách tính giờ sinh trong Tứ Trụ/Bát Tự chuyên sâu | Sai số giữa 2 cách thường dưới 45 phút ở Việt Nam, hiếm khi đổi khung giờ Chi trừ khi thời điểm sát ranh giới 2 giờ — **mức độ phổ biến của quan điểm B trong riêng giới Lục Nhâm chưa được xác minh qua nguồn chuyên biệt, cần đối chiếu thêm** |
| Có dùng Tiên Thiên Bát Quái ở bất kỳ khâu nào của Lục Nhâm hay không | **Không dùng** — Lục Nhâm chỉ dùng Hậu Thiên Bát Quái (đây là quan điểm chiếm đa số áp đảo trong các nguồn đã tra cứu) | — | Không tìm thấy nguồn nào cho rằng Lục Nhâm dùng Tiên Thiên Bát Quái; mục này liệt kê để đầy đủ, không phải điểm tranh cãi thật sự |

---

<a id="6-bai-tap-thuc-hanh"></a>
## 6. Bài tập thực hành

Làm theo đúng thứ tự — độ khó tăng dần. Cố gắng **không tra bảng** cho các bài 1–5, chỉ dùng bảng để tự đối chiếu sau khi làm.

**Bài 1.** Đọc ngay (không tra) Âm/Dương và Ngũ Hành của 4 Thiên Can: **Đinh, Tân, Mậu, Quý**.

**Bài 2.** Đọc ngay (không tra) Âm/Dương và Ngũ Hành của 4 Địa Chi: **Thìn, Dậu, Tỵ, Sửu**.

**Bài 3.** Điền vào chỗ trống chuỗi tương sinh: Mộc sinh ___ ; ___ sinh Thổ ; Thổ sinh ___ ; Kim sinh ___ ; ___ sinh Mộc.

**Bài 4.** Cho biết hành nào khắc hành nào trong 5 cặp sau (chỉ ghi chiều khắc đúng): Thổ–Thủy, Hỏa–Kim, Kim–Mộc, Thủy–Hỏa, Mộc–Thổ.

**Bài 5.** Đọc ngay (không tra) phương vị Hậu Thiên Bát Quái và Ngũ Hành của 4 quái: **Tốn, Cấn, Đoài, Khôn**.

**Bài 6.** Biết ngày 05/08/2026 là ngày **Tân Hợi** (kết quả ở mục 3). Dùng Phương pháp A (đếm từ mốc), hãy tự tính Can Chi của ngày **20/10/2026**.

**Bài 7.** Cũng dùng mốc 05/08/2026 = Tân Hợi, hãy tự tính Can Chi của ngày **25/12/2026**.

**Bài 8.** Cho biết ngày 01/01/2027 có số ngày Julius N = 2.461.407. Dùng Phương pháp B (công thức mod 10 / mod 12), hãy tính Can Chi của ngày này. Sau đó đối chiếu với kết quả suy ra được nếu dùng Phương pháp A từ mốc 05/08/2026 (chênh lệch 149 ngày) — hai cách phải cho cùng một đáp số.

**Bài 9.** Cho một ngày có Can Ngày là **Canh**. Dùng quy tắc Ngũ Thử Độn, hãy tính Can Chi của **giờ Dậu** (17:00–18:59) trong ngày đó.

**Bài 10 (bài tổng hợp).** Cho ngày dương lịch **25/12/2026**, giờ chiêm là **giờ Sửu** (01:00–02:59).
a) Tính Can Chi Ngày (có thể dùng lại kết quả Bài 7 nếu đã làm đúng).
b) Xác định tiết khí hiện hành tại ngày này (biết Đông Chí năm 2026 rơi vào khoảng 21–22/12, Tiểu Hàn khoảng 5–6/1/2027).
c) Tính Can Chi Giờ cho giờ Sửu bằng Ngũ Thử Độn.

---

<a id="7-dap-an-goi-y-kiem-tra-bai-tap"></a>
## 7. Đáp án / gợi ý kiểm tra bài tập

**Bài 1.** Đinh = Âm, Hỏa. Tân = Âm, Kim. Mậu = Dương, Thổ. Quý = Âm, Thủy.

**Bài 2.** Thìn = Dương, Thổ. Dậu = Âm, Kim. Tỵ = Âm, Hỏa. Sửu = Âm, Thổ.

**Bài 3.** Mộc sinh **Hỏa** ; **Hỏa** sinh Thổ ; Thổ sinh **Kim** ; Kim sinh **Thủy** ; **Thủy** sinh Mộc.

**Bài 4.** Thổ khắc Thủy. Hỏa khắc Kim. Kim khắc Mộc. Thủy khắc Hỏa. Mộc khắc Thổ.

**Bài 5.** Tốn = Đông Nam, Mộc. Cấn = Đông Bắc, Thổ. Đoài = Tây, Kim. Khôn = Tây Nam, Thổ.

**Bài 6.** Số ngày chênh lệch từ 05/08 đến 20/10/2026: tháng 8 còn lại 26 ngày (31−5) + tháng 9 (30 ngày) + 20 ngày của tháng 10 = **76 ngày**. Từ Tân Hợi, tiến 76 vị trí: 76 mod 10 = 6 → Can tiến 6 bước từ Tân: Tân→Nhâm→Quý→Giáp→Ất→Bính→**Đinh**. 76 mod 12 = 4 → Chi tiến 4 bước từ Hợi: Hợi→Tý→Sửu→Dần→**Mão**. → **Ngày 20/10/2026 = Đinh Mão** (đã đối chiếu khớp với lịch vạn niên).

**Bài 7.** Số ngày chênh lệch từ 05/08 đến 25/12/2026: 26 (còn lại của T8) + 30 (T9) + 31 (T10) + 30 (T11) + 25 (của T12) = **142 ngày**. 142 mod 10 = 2 → Can tiến 2 bước từ Tân: Tân→Nhâm→**Quý**. 142 mod 12 = 10 → Chi tiến 10 bước từ Hợi: Hợi→Tý→Sửu→Dần→Mão→Thìn→Tỵ→Ngọ→Mùi→Thân→**Dậu**. → **Ngày 25/12/2026 = Quý Dậu** (đã đối chiếu khớp với lịch vạn niên).

**Bài 8.** Can: (2.461.407+9) mod 10 = 2.461.416 mod 10 = 6 → dư 6 = **Canh**. Chi: (2.461.407+1) mod 12 = 2.461.408 mod 12 = 4 → dư 4 = **Thìn**. → **01/01/2027 = Canh Thìn**. Đối chiếu Phương pháp A: từ 05/08/2026 (Tân Hợi) đến 01/01/2027 là 149 ngày; 149 mod 10 = 9 → Tân tiến 9 bước = Canh (Tân→Nhâm→Quý→Giáp→Ất→Bính→Đinh→Mậu→Kỷ→**Canh**, đếm 9 bước); 149 mod 12 = 5 → Hợi tiến 5 bước = Thìn (Hợi→Tý→Sửu→Dần→Mão→**Thìn**). Hai phương pháp khớp nhau: **Canh Thìn** (đã đối chiếu khớp với lịch vạn niên).

**Bài 9.** Canh thuộc nhóm "Ất hoặc Canh" → giờ Tý = **Bính** Tý. Đếm tiến từ Tý đến Dậu là 9 bước (Tý→Sửu→Dần→Mão→Thìn→Tỵ→Ngọ→Mùi→Thân→Dậu). Can tiến 9 bước từ Bính: Bính→Đinh→Mậu→Kỷ→Canh→Tân→Nhâm→Quý→Giáp→**Ất**. → **Giờ Dậu = Ất Dậu**.

**Bài 10.**
a) Theo Bài 7: **Ngày 25/12/2026 = Quý Dậu**.
b) Đông Chí 2026 (~21–22/12) đã qua, Tiểu Hàn 2027 (~5–6/1) chưa tới → **tiết khí hiện hành là Đông Chí**.
c) Quý thuộc nhóm "Mậu hoặc Quý" → giờ Tý = **Nhâm** Tý. Đếm tiến 1 bước đến giờ Sửu: Nhâm→**Quý**. Chi tiến 1 bước: Tý→Sửu. → **Giờ Sửu = Quý Sửu**.

---

<a id="8-tieu-chi-hoan-thanh-giai-doan-0-checklist-tu-cham"></a>
## 8. Tiêu chí hoàn thành Giai đoạn 0 (checklist tự chấm)

Giáo trình gốc quy định: *"Bạn có thể tính ngay Can Chi của ngày hôm nay, nói ngay Ngũ Hành và Âm Dương của bất kỳ Can/Chi nào được hỏi, trong vòng 3 giây, không cần suy nghĩ."* Diễn giải thành checklist cụ thể — tự đánh dấu ✅ cho từng dòng, chỉ chuyển sang Giai đoạn 1 khi **toàn bộ** các dòng đều đạt:

- [ ] Đọc thuộc lòng liền mạch 10 Thiên Can theo đúng thứ tự, không vấp, không cần nhìn bảng.
- [ ] Đọc thuộc lòng liền mạch 12 Địa Chi theo đúng thứ tự, không vấp, không cần nhìn bảng.
- [ ] Với bất kỳ Can nào được hỏi ngẫu nhiên (không theo thứ tự), trả lời đúng Âm/Dương và Ngũ Hành trong vòng 3 giây.
- [ ] Với bất kỳ Chi nào được hỏi ngẫu nhiên, trả lời đúng Âm/Dương và Ngũ Hành trong vòng 3 giây — **đặc biệt không nhầm nhóm Thìn Tuất Sửu Mùi (đều là Thổ)**.
- [ ] Với bất kỳ 2 hành nào được hỏi, trả lời ngay được có sinh/khắc nhau hay không, và nếu có thì chiều nào khắc/sinh chiều nào.
- [ ] Đọc đúng phương vị Hậu Thiên Bát Quái của cả 8 quái mà không nhầm sang Tiên Thiên.
- [ ] Tự tính được Can Chi của ngày hôm nay (ngày thực tế lúc làm bài tập) bằng ít nhất 1 trong 2 phương pháp đã học, và đối chiếu đúng với lịch vạn niên.
- [ ] Tự tra và xác định đúng tiết khí hiện hành của ngày hôm nay.
- [ ] Cho một Can Ngày bất kỳ, tự suy ra đúng Can Chi của bất kỳ giờ chiêm nào trong ngày đó bằng Ngũ Thử Độn, không tra bảng có sẵn (được phép tra lại bảng khởi Can giờ Tý nếu chưa thuộc, nhưng phần đếm tiếp phải tự làm).
- [ ] Phân biệt được giờ chiêm và giờ hành chính, quy đổi đúng một thời điểm đồng hồ bất kỳ sang giờ Chi tương ứng.
- [ ] Làm đúng ít nhất 8/10 bài tập ở mục 6 mà không cần xem đáp án trước.

Nếu còn mục nào chưa đạt, **quay lại đúng phần tương ứng trong mục 2, luyện thêm 1–2 ngày rồi tự kiểm tra lại** — đừng chuyển sang Giai đoạn 1 khi còn thao tác nào phải "dừng lại suy nghĩ", vì Giai đoạn 1 (dựng Địa Bàn – Thiên Bàn) đòi hỏi thực hiện liên tục hàng chục thao tác Can Chi/Ngũ Hành trong một lần dựng bàn.

---

<a id="9-tai-lieu-nguon-tham-khao-da-dung-de-bien-soan-bai-nay"></a>
## 9. Tài liệu & nguồn tham khảo đã dùng để biên soạn bài này

Các nội dung kỹ thuật cốt lõi của bài học đã được tra cứu và đối chiếu chéo tối thiểu 2 nguồn độc lập trước khi đưa vào bài, cụ thể:

**Bảng Thiên Can – Địa Chi (chữ Hán, Âm Dương, Ngũ Hành):**
- Wikipedia tiếng Việt, mục "Can Chi" — https://vi.wikipedia.org/wiki/Can_Chi
- Đối chiếu chéo qua nhiều trang phong thủy/tử vi phổ thông (thayhuyenphongthuy.com, lichngaytot.com, phongthuykhaitoan.com) — các nguồn này thống nhất với nhau và với Wikipedia.

**Công thức tính Can Chi Ngày theo số ngày Julius:**
- Thuật toán tính âm lịch của Hồ Ngọc Đức (trích dẫn qua thuviengdpt.info) — https://thuviengdpt.info/thuat-toan-tinh-am-lich/
- Đối chiếu độc lập: tự tính số ngày Julius bằng công thức thiên văn chuẩn (Fliegel & Van Flandern) rồi áp công thức trên, so khớp kết quả với 4 ngày thực tế tra từ lịch vạn niên trực tuyến (05/08/2026, 20/10/2026, 25/12/2026, 01/01/2027 — nguồn: baoquocte.vn, baonghean.vn, xemlicham.com, lichngaytot.com) — cả 4/4 trường hợp khớp tuyệt đối, cho độ tin cậy cao với công thức đã trình bày.

**Quy tắc Ngũ Thử Độn (Can Chi Giờ theo Can Ngày):**
- lichngaytot.com, mục "Cách tính can giờ qua can ngày" — https://lichngaytot.com/12-con-giap/cach-tinh-can-gio-qua-can-ngay-276-152853.html
- xemtuong.net, "Bảng tính can giờ theo can ngày" — http://xemtuong.net/baiviet.php?id=-bang-tinh-can-gio-theo-can-ngay-tu-vi-xem-ngay-gio-cach-tinh-can-chi-cua-gio-cach-tinh-can-cua-gio-cach-tinh-can-cua-gio-sinh-cach-
- Câu phú Hán Việt "Giáp Kỷ hoàn gia Giáp..." — kiến thức phổ biến trong các sách Tử Bình/Lục Nhâm cổ, khớp với nội dung 2 nguồn trên; **chưa dẫn được một bản in cổ thư cụ thể ghi câu phú này trong khuôn khổ tra cứu của bài — nên coi là tri thức phổ thông được nhiều nguồn hiện đại xác nhận thống nhất, không phải trích dẫn nguyên văn từ một cổ thư định danh được**.

**24 tiết khí:**
- Wikipedia tiếng Việt, mục "Tiết khí" — https://vi.wikipedia.org/wiki/Tiết_khí
- Đối chiếu chi tiết cho năm 2026 (Đại Thử, Lập Thu, Đông Chí, Tiểu Hàn) qua lichngaytot.com (mục lịch tháng 8/2026) và ngaydep.com/thegioinem.com (mục Đông Chí 2026) — ghi nhận sai lệch nhỏ 1 ngày giữa vài nguồn ở mốc Đông Chí (21 hoặc 22/12/2026), đã ghi chú rõ trong bài là "khoảng ngày gần đúng, cần đối chiếu lịch vạn niên đúng năm".

**Hậu Thiên Bát Quái và phương vị:**
- Wikipedia tiếng Việt, mục "Bát quái" — https://vi.wikipedia.org/wiki/Bát_quái
- Đối chiếu số Lạc Thư (Khảm 1, Khôn 2, Chấn 3, Tốn 4, Càn 6, Đoài 7, Cấn 8, Ly 9) qua kết quả tìm kiếm tổng hợp liên quan đến nghiencuulichsu.com và vietsciences.free.fr — thống nhất với bảng phương vị lấy từ Wikipedia.
- *Lưu ý:* một nguồn khác (yhoccanban.com) trình bày một cách phân bố Ngũ Hành–phương vị đơn giản hóa theo 5 phương (không phải 8 phương vị đầy đủ của Hậu Thiên Bát Quái) — bài học **không dùng** cách trình bày này vì không khớp với hệ 8 phương vị chuẩn được đa số nguồn khác xác nhận; nêu ra ở đây để minh bạch về việc đã cân nhắc và loại bỏ nguồn này.

**Giờ chiêm, giờ Mặt Trời thực, phương trình thời gian:**
- benhviendongho.vn, mục "Phương trình thời gian" — https://benhviendongho.vn/phuong-trinh-thoi-gian/
- Đối chiếu khái niệm giờ Mặt Trời qua unisolar.com.vn, mục "Giờ mặt trời là gì" — https://unisolar.com.vn/gio-mat-troi-la-gi/
- **Mức độ phổ biến của việc hiệu chỉnh giờ Mặt Trời thực *riêng trong giới thực hành Lục Nhâm* (khác với Bát Tự/Tử Bình) chưa tìm được nguồn chuyên biệt xác nhận — đã ghi rõ trong bảng đối chiếu trường phái ở mục 5 là "cần đối chiếu thêm"**, không trình bày như một quy tắc chắc chắn.

**Tranh luận "giờ Tý sớm/muộn":**
- lyso.vn, mục "Cách tính giờ Tý là của ngày hôm trước hay của ngày hôm sau" — https://lyso.vn/xem-mon-khac/cach-tinh-gio-ty-la-cua-ngay-hom-truoc-hay-cua-ngay-hom-sau-t116280/
- Đối chiếu qua diễn đàn tuvilyso.org — cả hai nguồn xác nhận đây là điểm có tranh luận thật sự giữa các trường phái/công cụ, không phải một quy tắc thống nhất tuyệt đối. **Đã không tìm thấy tài liệu định danh rõ lập trường chính thức của riêng môn Lục Nhâm về điểm này** — trình bày trong bài như một điểm cần tự chọn quy ước và giữ nhất quán, đúng nguyên tắc "nêu rõ cả hai khi nguồn mâu thuẫn".

**Điểm chưa xác minh được nguồn — cần đối chiếu thêm khi có điều kiện:**
- Lập trường chính thức (nếu có) của riêng trường phái Lục Nhâm — phân biệt với Tử Bình/Bát Tự nói chung — về vấn đề "giờ Tý sớm/muộn" khi tính Can Chi Ngày.
- Mức độ và tần suất thực hành hiệu chỉnh giờ Mặt Trời thực theo kinh độ địa phương trong cộng đồng học Lục Nhâm hiện nay (bằng chứng hiện có chủ yếu đến từ giới Bát Tự/Tử Bình, suy diễn sang Lục Nhâm là hợp lý về mặt logic thiên văn nhưng chưa có nguồn Lục Nhâm chuyên biệt xác nhận).
- Bản gốc chữ Hán và xuất xứ cổ thư chính xác của câu phú "Ngũ Thử Độn" — nội dung câu phú được nhiều nguồn hiện đại dẫn lại thống nhất, nhưng bài chưa truy được tới một ấn bản cổ thư cụ thể.

---

*Ghi chú cuối bài: toàn bộ kiến thức trong Bài học 0 — Can Chi, Âm Dương, Ngũ Hành, Bát Quái, lịch pháp và tiết khí — không phải là kiến thức riêng của Lục Nhâm. Đây là "ngôn ngữ chung" của hầu hết các môn huyền học phương Đông (Bát Tự/Tứ Trụ, Tử Vi Đẩu Số, Kỳ Môn Độn Giáp, Thái Ất Thần Số, phong thủy...). Học chắc phần này một lần, bạn sẽ dùng lại được cho bất kỳ môn nào trong số đó về sau, không chỉ riêng Lục Nhâm.*
