/* Học viện Trader – lịch tin kinh tế Mỹ quan trọng với vàng.
   Cập nhật mỗi cuối tuần: sửa "updated" và thêm tuần mới vào cuối danh sách "weeks" (xóa tuần đã qua ở đầu danh sách).
   Giờ ghi theo giờ Việt Nam. impact: 'cao' hoặc 'vua'. forecast/previous để trống '' nếu chưa có. */
window.HVT_LICHTIN = {
  updated: '05/12/2026',
  source: 'TradingView, chỉ lấy tin Mỹ mức ảnh hưởng cao',
  weeks: [
    {
      label: 'Tuần 07/12 – 11/12/2026',
      days: [
        { day: 'Thứ Tư 09/12', events: [
          { time: '22:00', name: 'Doanh số nhà hiện có (tháng 11)', impact: 'vua', forecast: '3,65 triệu', previous: '3,75 triệu', note: 'Thường ít tác động lên vàng hơn các tin lạm phát và việc làm.' }
        ] },
        { day: 'Thứ Năm 10/12', events: [
          { time: '02:00', name: 'Fed công bố lãi suất (FOMC)', impact: 'cao', forecast: '4,25%', previous: '', note: 'Ra lúc rạng sáng giờ Việt Nam. Chú ý cả họp báo của Chủ tịch Fed sau đó khoảng 30 phút, vàng thường biến động mạnh trong khung giờ này.' },
          { time: '20:30', name: 'CPI tháng 11 (so với cùng kỳ)', impact: 'cao', forecast: '3,7%', previous: '3,7%', note: 'Lạm phát cao hơn dự báo thường làm tăng kỳ vọng lãi suất cao, gây áp lực lên vàng.' },
          { time: '20:30', name: 'CPI tháng 11 (so với tháng trước)', impact: 'cao', forecast: '-0,1%', previous: '0,4%', note: 'Ra cùng lúc với CPI so với cùng kỳ.' },
          { time: '20:30', name: 'CPI lõi tháng 11 (so với tháng trước)', impact: 'cao', forecast: '0,2%', previous: '0,3%', note: 'CPI lõi bỏ giá thực phẩm và năng lượng, thị trường theo dõi sát số này.' },
          { time: '20:30', name: 'CPI lõi tháng 11 (so với cùng kỳ)', impact: 'cao', forecast: '2,9%', previous: '2,6%', note: '' },
          { time: '20:30', name: 'Đơn xin trợ cấp thất nghiệp lần đầu (tuần)', impact: 'vua', forecast: '190 nghìn', previous: '181 nghìn', note: 'Ra cùng giờ CPI nên thường bị tin lạm phát lấn át.' }
        ] }
      ]
    }
  ]
};
