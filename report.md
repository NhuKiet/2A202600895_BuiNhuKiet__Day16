# BÁO CÁO KẾT QUẢ LAB 16 - PHƯƠNG ÁN DỰ PHÒNG CPU INSTANCE

1. **Lý do sử dụng CPU thay GPU:** Do tài khoản AWS (hiện đang ở chế độ Free Tier/Academy) có giới hạn hạn mức (quota) rất nghiêm ngặt đối với các dòng máy GPU như `g4dn.xlarge`, việc xin cấp thêm quota là không khả thi. Do đó, em đã chuyển sang phương án sử dụng CPU Instance (`t3.micro`) để triển khai bài toán Machine Learning với LightGBM thay vì vLLM, giúp tiết kiệm chi phí mà vẫn đảm bảo trải nghiệm đầy đủ quy trình IaC (Terraform) trên môi trường Cloud.

2. **Training Time & AUC:** Việc huấn luyện mô hình trên bộ dữ liệu Credit Card Fraud (gần 285 nghìn dòng) hoàn thành cực kỳ ấn tượng, chỉ mất khoảng **1.78 giây**. Chỉ số AUC-ROC đạt mức rất cao là **0.9367**. Điều này chứng minh rằng đối với bài toán dữ liệu dạng bảng (tabular data), việc sử dụng thuật toán Gradient Boosting trên CPU là một giải pháp tối ưu và hiệu quả về mặt chi phí so với việc thuê GPU đắt đỏ.

3. **Inference Speed:** Tốc độ suy luận (latency) của mô hình rất nhanh, chỉ mất **0.70 ms** cho 1 dòng dữ liệu và **0.90 ms** cho một batch 1000 dòng. Tốc độ này dư sức đáp ứng được yêu cầu phản hồi theo thời gian thực (Real-time) của các hệ thống Phát hiện gian lận (Fraud Detection) trong thực tế.
