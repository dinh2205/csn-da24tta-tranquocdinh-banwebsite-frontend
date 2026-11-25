import { useEffect, useRef, useState } from 'react';

// TÌM KIẾM BẰNG GIỌNG NÓI: dùng Web Speech API có sẵn trong trình duyệt (Chrome, Edge, Safari mới), nghe tiếng Việt (vi-VN).
// Trình duyệt không hỗ trợ (vd Firefox) thì coDuoc = false → ô tìm kiếm ẩn nút micro.
// Lưu ý: Chrome / Edge gửi âm thanh lên máy chủ nhận dạng giọng nói của hãng trình duyệt để chuyển thành chữ.
//   batDau(): bật micro (trình duyệt hỏi quyền lần đầu)   dung(): tắt
//   onXong(chu): gọi khi nghe xong 1 câu (chữ cuối cùng)   onTamThoi(chu): chữ đang nghe dở, để hiện ngay vào ô
const LayLop = () => (typeof window === 'undefined' ? null : window.SpeechRecognition || window.webkitSpeechRecognition || null);

export function useGiongNoi({ onXong, onTamThoi }) {
    const coDuoc = !!LayLop();
    const [dangNghe, setDangNghe] = useState(false);
    const [loi, setLoi] = useState('');
    const nhanDang = useRef(null);
    const goiLai = useRef({ onXong, onTamThoi });
    goiLai.current = { onXong, onTamThoi };

    useEffect(() => () => nhanDang.current?.abort(), []);

    const batDau = () => {
        const Lop = LayLop();
        if (!Lop) return;
        nhanDang.current?.abort();
        const n = new Lop();
        n.lang = 'vi-VN';
        n.interimResults = true;
        n.maxAlternatives = 1;
        n.continuous = false;
        n.onstart = () => {
            setDangNghe(true);
            setLoi('');
        };
        n.onresult = (e) => {
            let chu = '';
            let xong = false;
            for (let i = e.resultIndex; i < e.results.length; i++) {
                chu += e.results[i][0].transcript;
                if (e.results[i].isFinal) xong = true;
            }
            // Bỏ dấu chấm câu cuối mà máy tự thêm
            chu = chu.trim().replace(/[.。!?]+$/, '');
            if (xong) goiLai.current.onXong?.(chu);
            else goiLai.current.onTamThoi?.(chu);
        };
        n.onerror = (e) => {
            setLoi(
                e.error === 'not-allowed' || e.error === 'service-not-allowed'
                    ? 'Bạn chưa cho phép dùng micro'
                    : e.error === 'no-speech'
                      ? 'Không nghe thấy gì, bạn thử nói lại nhé'
                      : e.error === 'network'
                        ? 'Cần kết nối mạng để nhận giọng nói'
                        : e.error === 'aborted'
                          ? ''
                          : 'Không nhận được giọng nói, bạn thử lại nhé',
            );
        };
        n.onend = () => setDangNghe(false);
        nhanDang.current = n;
        try {
            n.start();
        } catch {
            setDangNghe(false);
        }
    };
    const dung = () => nhanDang.current?.stop();

    return { coDuoc, dangNghe, loi, batDau, dung, xoaLoi: () => setLoi('') };
}
