export const NGAY_CAP_NHAT = '01/11/2026';

export const HOTLINE = '0989 264 583';
export const EMAIL = 'quocdinhvta@gmail.com';

export const chinhSach = [
    {
        id: 'dieu-khoan',
        ten: 'Điều khoản sử dụng',
        moTa: 'Các quy định khi bạn tạo tài khoản, mua và sử dụng mẫu website tại Website Design.',
        icon: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5ZM14 3v5h5M9 13h6M9 17h6M9 9h1',
        muc: [
            {
                tieuDe: 'Phạm vi áp dụng',
                doan: [
                    'Điều khoản này áp dụng cho mọi người truy cập Website Design, gồm xem mẫu, tạo tài khoản, mua mẫu và đặt dịch vụ hỗ trợ.',
                    'Khi đánh dấu “Tôi đồng ý với Điều khoản sử dụng” lúc đăng ký, bạn xác nhận đã đọc và chấp nhận các nội dung dưới đây.',
                ],
            },
            {
                tieuDe: 'Tài khoản',
                ds: [
                    'Thông tin đăng ký (họ tên, email, số điện thoại) cần chính xác để chúng tôi giao mẫu và hỗ trợ bạn.',
                    'Bạn tự bảo quản mật khẩu và chịu trách nhiệm với mọi hoạt động trong tài khoản của mình.',
                    'Nếu nghi ngờ tài khoản bị người khác dùng, hãy đổi mật khẩu ở Tài khoản → Thông tin cá nhân và báo cho chúng tôi.',
                ],
            },
            {
                tieuDe: 'Mua mẫu và thanh toán',
                ds: [
                    'Giá hiển thị trên trang là số tiền bạn cần thanh toán, đã gồm ưu đãi đang áp dụng (nếu có).',
                    'Thanh toán bằng mã QR chuyển khoản qua app ngân hàng, ZaloPay hoặc MoMo. Đơn tự chuyển sang “Đã thanh toán” khi tiền về.',
                    'Sau khi thanh toán, bạn tải mã nguồn ở Tài khoản → Lịch sử mua hàng và có thể tải lại bất cứ lúc nào.',
                ],
            },
            {
                tieuDe: 'Quyền sử dụng mẫu',
                doan: ['Bạn được chỉnh sửa và dùng mẫu làm website của mình lâu dài. Những việc được làm và không được làm với mẫu đã mua được ghi rõ trong trang Bản quyền & giấy phép.'],
                xem: { ten: 'Bản quyền & giấy phép', to: '/chinh-sach/ban-quyen' },
            },
            {
                tieuDe: 'Hành vi không được phép',
                ds: [
                    'Bán lại, chia sẻ mã nguồn hoặc đăng lại mẫu dưới dạng mẫu website.',
                    'Dùng website để phát tán nội dung vi phạm pháp luật, lừa đảo hoặc gây hại cho người khác.',
                    'Cố tình làm gián đoạn hệ thống, dò quét lỗi bảo mật hoặc tạo tài khoản ảo hàng loạt.',
                ],
                ghiChu: 'Tài khoản vi phạm có thể bị tạm khóa sau khi chúng tôi thông báo cho bạn.',
            },
            {
                tieuDe: 'Thay đổi điều khoản',
                doan: ['Điều khoản có thể được cập nhật khi website thay đổi tính năng. Ngày cập nhật mới nhất luôn ghi ở đầu trang. Bạn tiếp tục sử dụng website nghĩa là đồng ý với bản mới.'],
            },
        ],
    },
    {
        id: 'bao-mat',
        ten: 'Chính sách bảo mật',
        moTa: 'Chúng tôi thu thập thông tin gì, dùng vào việc gì và bạn kiểm soát thông tin của mình ra sao.',
        icon: 'M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3ZM9 12l2 2 4-4',
        muc: [
            {
                tieuDe: 'Thông tin chúng tôi thu thập',
                ds: [
                    'Thông tin tài khoản: họ tên, email, số điện thoại và mật khẩu bạn nhập khi đăng ký.',
                    'Thông tin đơn hàng: mẫu đã mua, số tiền, mã đơn và thời gian thanh toán.',
                    'Nội dung bạn gửi khi liên hệ, đặt dịch vụ hoặc nhắn hỗ trợ.',
                ],
                ghiChu: 'Chúng tôi không thu thập số thẻ hay mật khẩu ngân hàng. Việc chuyển khoản diễn ra trong app ngân hàng hoặc ví điện tử của bạn.',
            },
            {
                tieuDe: 'Mục đích sử dụng',
                ds: [
                    'Tạo và quản lý tài khoản, giao mã nguồn sau khi thanh toán.',
                    'Xác nhận đơn hàng và hỗ trợ khi bạn gặp sự cố.',
                    'Gửi thông báo liên quan đến đơn hàng và yêu cầu dịch vụ của bạn.',
                ],
            },
            {
                tieuDe: 'Chia sẻ thông tin',
                doan: ['Thông tin của bạn không được bán hay chia sẻ cho bên thứ ba. Chúng tôi chỉ cung cấp khi cơ quan nhà nước có thẩm quyền yêu cầu theo quy định pháp luật.'],
            },
            {
                tieuDe: 'Bảo vệ thông tin',
                doan: ['Chỉ đội ngũ quản trị được xem thông tin đơn hàng để xử lý và hỗ trợ. Bạn nên dùng mật khẩu mạnh và không chia sẻ mật khẩu cho người khác.'],
            },
            {
                tieuDe: 'Quyền của bạn',
                ds: [
                    'Xem, sửa thông tin cá nhân và đổi mật khẩu ở Tài khoản → Thông tin cá nhân.',
                    'Yêu cầu xóa tài khoản bằng cách gửi email cho chúng tôi.',
                ],
            },
            {
                tieuDe: 'Dữ liệu lưu trên trình duyệt',
                doan: ['Website lưu một số dữ liệu trên trình duyệt như giỏ hàng, danh sách yêu thích và trạng thái đăng nhập để bạn không phải chọn lại mỗi lần vào trang. Bạn có thể xóa dữ liệu này trong cài đặt trình duyệt.'],
            },
        ],
    },
    {
        id: 'ban-quyen',
        ten: 'Bản quyền & giấy phép',
        moTa: 'Bạn được làm gì với mẫu đã mua và những điều cần tránh.',
        icon: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.2 13.9 7 21l5-3 5 3-1.2-7.1',
        muc: [
            {
                tieuDe: 'Bạn nhận được gì',
                doan: ['Mỗi lần mua, bạn nhận giấy phép sử dụng cho tài khoản đã mua, kèm toàn bộ mã nguồn của mẫu trong một file .zip. Mỗi tài khoản mua một mẫu một lần và dùng lâu dài.'],
            },
            {
                tieuDe: 'Được phép',
                ds: [
                    'Chỉnh sửa giao diện, nội dung, màu sắc và font chữ theo ý bạn.',
                    'Đưa website lên mạng với tên miền của bạn.',
                    'Dùng mẫu cho website cá nhân hoặc website của doanh nghiệp, cửa hàng của bạn.',
                ],
                kieu: 'duoc',
            },
            {
                tieuDe: 'Không được phép',
                ds: [
                    'Bán lại mẫu, dù đã chỉnh sửa hay chưa.',
                    'Chia sẻ mã nguồn hoặc đăng lên kho mã công khai cho người khác tải.',
                    'Đăng lại mẫu dưới dạng mẫu website trên trang khác.',
                ],
                kieu: 'cam',
            },
            {
                tieuDe: 'Hình ảnh trong mẫu',
                doan: ['Ảnh minh họa trong mẫu chỉ để trình diễn. Khi đưa website vào sử dụng, bạn nên thay bằng ảnh của mình hoặc ảnh có giấy phép phù hợp.'],
            },
            {
                tieuDe: 'Khi có vi phạm',
                doan: ['Nếu phát hiện mẫu bị bán lại hoặc chia sẻ trái phép, chúng tôi có thể khóa tài khoản liên quan và ngừng hỗ trợ cho mẫu đó.'],
            },
        ],
    },
    {
        id: 'hoan-tien',
        ten: 'Chính sách hoàn tiền',
        moTa: 'Khi nào bạn được hoàn tiền và cách gửi yêu cầu.',
        icon: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2',
        muc: [
            {
                tieuDe: 'Trường hợp được hoàn tiền',
                doan: ['Bạn được hoàn 100% số tiền đã thanh toán nếu mẫu có lỗi sẵn mà đội ngũ không sửa được trong 7 ngày kể từ lúc mua. Ví dụ:'],
                ds: [
                    'Website không chạy được dù bạn đã làm đúng hướng dẫn cài đặt.',
                    'Trang hoặc tính năng có trong bản demo nhưng bị thiếu trong mã nguồn.',
                    'Bạn bị trừ tiền hai lần cho cùng một đơn.',
                ],
                kieu: 'duoc',
            },
            {
                tieuDe: 'Trường hợp không hoàn tiền',
                ds: [
                    'Mẫu chạy đúng như bản demo nhưng bạn đổi ý không dùng nữa.',
                    'Lỗi phát sinh do bạn tự sửa mã nguồn hoặc cấu hình hosting.',
                    'Lỗi được báo sau 7 ngày kể từ lúc mua. Lỗi có sẵn trong mẫu vẫn được sửa miễn phí.',
                ],
                kieu: 'cam',
            },
            {
                tieuDe: 'Cách gửi yêu cầu',
                buoc: [
                    `Gọi hotline ${HOTLINE} hoặc gửi email tới ${EMAIL}, kèm mã đơn và ảnh chụp lỗi.`,
                    'Đội ngũ kiểm tra và sửa lỗi cho bạn.',
                    'Nếu không sửa được trong 7 ngày kể từ lúc mua, chúng tôi hoàn tiền về đúng tài khoản bạn đã dùng để chuyển khoản.',
                ],
            },
            {
                tieuDe: 'Sau khi hoàn tiền',
                doan: ['Giấy phép của mẫu đó hết hiệu lực. Bạn cần gỡ mẫu khỏi website đang dùng và không tiếp tục sử dụng mã nguồn đã tải.'],
            },
        ],
    },
];
