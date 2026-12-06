'use strict';

/* =====================================================================
   TeknoFix - İş Emri ve Onay Takip Prototipi
   Backend yoktur. Veriler tarayıcının localStorage alanında tutulur
   (veritabanı simülasyonu). SMS/WhatsApp/E-posta gönderimi simüledir.
   ===================================================================== */

const STORAGE_KEY = 'teknofix_prototip_v1';

/* ---------------------------- Dil metinleri ---------------------------- */
const I18N = {
  tr: {
    appTitle: 'TeknoFix - İş Emri ve Onay Takip Prototipi',
    appSub: 'Dizüstü bilgisayar tamir atölyesi',
    activeRole: 'Aktif Rol:',
    roleNow: 'Şu an:',
    hint_kabul: 'Bu rolde cihaz kabul eder, müşteri onay/ret kararını kaydeder ve cihazı teslim edersiniz.',
    hint_teknisyen: 'Bu rolde arıza kalemi ekler ve müşterinin onayladığı onarımı tamamlarsınız.',
    hint_yonetici: 'Bu rolde KPI raporunu inceler ve atölye politikalarını yönetirsiniz.',
    step1: 'Teşhis', step2: 'Müşteri Onayı', step2ek: 'Ek Onay', step3: 'Onarım', step4: 'Teslime Hazır', step5: 'Teslim Edildi',
    role_kabul: 'Servis Kabul Görevlisi',
    role_teknisyen: 'Teknik Servis Teknisyeni',
    role_yonetici: 'Atölye Yöneticisi',
    tab1: '1. Cihaz Kabul', tab2: '2. İş Emri ve Onay', tab3: '3. Teknisyen Ekranı', tab4: '4. Yönetim KPI Raporu',
    footer: 'ISE353 Sistem Analizi ve Tasarımı — Öğrenci Prototipi (Veritabanı kaydı ve WhatsApp/E-posta bildirimleri simüle edilmiştir.)',
    resetData: 'Prototip verilerini sıfırla',
    resetConfirm: 'Tüm prototip verileri başlangıç haline dönecek. Emin misiniz?',
    resetDone: 'Prototip verileri başlangıç haline getirildi.',

    st_TESHIS_BEKLIYOR: 'Teşhis Bekliyor', st_ONAY_BEKLIYOR: 'Onay Bekliyor', st_EK_ONAY_BEKLIYOR: 'Ek Onay Bekliyor',
    st_ONARIMDA: 'Onarımda', st_TESLIME_HAZIR: 'Teslime Hazır', st_TESLIM_EDILDI: 'Teslim Edildi',
    it_ONAY_BEKLIYOR: 'Beklemede', it_ONAYLANDI: 'Onaylandı', it_REDDEDILDI: 'Müşteri Reddetti',
    type_ILK: 'İlk', type_EK: 'Ek Arıza',
    ch_whatsapp: 'WhatsApp Onay Mesajı [SİMÜLE]', ch_email: 'E-posta Onayı [SİMÜLE]', ch_banko: 'Bankoda İmza',

    // Cihaz kabul
    intakeTitle: '1. Cihaz Kabul ve Geçmiş Onarım Sorgulama',
    serial: 'Cihaz Seri Numarası', queryHistory: 'Geçmişi Sorgula',
    serialHint: 'Tekrarlayan arıza testi için <code>SN-8849201</code> yazıp Geçmişi Sorgula butonuna basın.',
    model: 'Cihaz Marka / Model', customer: 'Müşteri Adı Soyadı', complaint: 'Bildirilen Arıza / Şikayet', dueDate: 'Tahmini Teslim Tarihi',
    phModel: 'Örn: Dell Latitude 5430', phCustomer: 'Örn: Mehmet D.', phComplaint: 'Örn: Isınma ve ani kapanma',
    createWO: 'Yeni İş Emri Aç (#{id})',
    histWarn: '<b class="warn">UYARI: Bu seri numarasına ait {days} gün önce kapatılmış #{id} nolu iş emri bulundu!</b> <b>Önceki işlem:</b> {work} (Teslim: {date}).',
    histWhat: '<b>Ne Yapılmalı?</b> Cihaz aynı sorunla geldiyse aşağıdaki kutuyu işaretli bırakarak önceki onarıma bağlayın. Farklı bir arızaysa işareti kaldırın.',
    linkPrev: '#{id} nolu önceki onarıma (Tekrarlayan Arıza) bağla',
    openWarn: '<b class="warn">Bu cihaz için zaten açık bir iş emri var: #{id} ({status}).</b> Aynı cihaz için ikinci kayıt açılamaz. Mevcut iş emrini kullanın.',
    openGo: 'Mevcut İş Emrini Aç',
    noHistory: 'Bu seri numarasına ait önceki onarım kaydı bulunamadı. Cihaz yeni kayıt olarak açılacak.',
    errMissing: 'Lütfen seri numarası, marka/model, müşteri adı, şikayet ve teslim tarihi alanlarını doldurun.',
    errCheckFirst: 'Bu seri numarasına ait geçmiş kayıt bulundu. Lütfen aşağıdaki uyarıyı kontrol edip butona tekrar basın.',
    errOpenExists: 'Bu cihaz için açık bir iş emri bulunduğundan yeni iş emri açılamadı.',
    created: 'Yeni İş Emri #{id} oluşturuldu.',
    createdLinked: 'Yeni İş Emri #{id} oluşturuldu ve #{prev} nolu önceki onarıma bağlandı (Tekrarlayan Arıza).',
    openInApproval: 'İş Emri ve Onay Sekmesinde Aç', openInTech: 'Teknisyen Ekranında Aç',
    roleOnlyKabul: 'Cihaz kabulü, müşteri onay/ret kaydı ve teslim işlemi yalnızca <b>Servis Kabul Görevlisi</b> rolünde yapılabilir. İşlem yapmak için üstten Servis Kabul Görevlisi rolüne geçin.',

    // Ortak iş emri alanları
    selectWO: 'İş Emri Seçin:',
    device: 'Cihaz', serialNo: 'Seri No', customerL: 'Müşteri', due: 'Teslim Tarihi', prevLink: 'Önceki Onarım Bağlantısı',
    none: 'Yok (NULL)', approvedTotal: 'Onaylı Toplam Tutar',

    // Onay sekmesi
    approvalTitle: '2. İş Emri Detayı, Müşteri Onayı ve Kısmi Ret',
    itemsTitle: 'İşlem Açıklaması ({n})',
    colNo: '#', colType: 'Tür', colDesc: 'İşlem Açıklaması', colAmount: 'Tutar (TL)', colStatus: 'Onay Durumu', colAction: 'İşlem',
    approve: 'Onayla', reject: 'Reddet', selApprove: 'Seçildi: Onay', selReject: 'Seçildi: Ret',
    noItems: 'Teknisyen bu iş emri için henüz arıza kalemi girmedi. Teşhis tamamlandığında kalemler burada görünecek.',
    decisionBox: 'Zorunlu Teslim Tarihi ve Onay Kanalı (İyileştirme #1)',
    newDue: 'Güncel Teslim Tarihi (Zorunlu)', channel: 'Onay Kanalı',
    notified: 'Yeni teslim tarihi müşteriye bildirildi',
    saveDecision: 'Müşteri Kararını Kaydet ve Onarım Kilidini Aç',
    errUndecided: 'Lütfen bekleyen tüm kalemler için Onayla veya Reddet seçin.',
    errDate: 'Lütfen geçerli bir güncel teslim tarihi girin.',
    errNotified: 'Lütfen güncel teslim tarihini kontrol edin ve "Yeni teslim tarihi müşteriye bildirildi" kutucuğunu işaretleyin.',
    saved: 'Müşteri kararı kaydedildi. Onaylanan kalemler için iş emri Onarımda durumuna alındı ve teknisyen kilidi açıldı.',
    savedNoRepair: 'Müşteri kararı kaydedildi. Hiçbir kalem onaylanmadığı için cihaz onarım yapılmadan iade edilmek üzere Teslime Hazır durumuna alındı.',
    deliver: 'Cihazı Teslim Et ve Kapat',
    delivered: 'İş Emri #{id} müşteriye teslim edildi ve kapatıldı.',
    infoWaitingTech: 'Onarım teknisyende devam ediyor. Teknisyen "Onarımı Tamamla" dediğinde teslim butonu burada açılacak.',
    infoWaitingDiag: 'Teknisyen teşhis kalemlerini girene kadar müşteriden onay alınamaz.',
    infoClosed: 'Bu iş emri {date} tarihinde teslim edilerek kapatılmıştır.',

    // Fiş
    receiptOp: 'Operasyonel Çıktı', receiptHeading: 'Müşteri Onay ve Teslim Özeti Fişi', receiptNo: 'Fiş No',
    colItem: 'İşlem', colDecision: 'Müşteri Kararı', colPrice: 'Fiyat', colEffect: 'Tutara Etkisi',
    sumApproved: 'Onaylanan ({n} kalem)', sumRejected: 'Reddedilen ({n} kalem)', sumPending: 'Karar bekleyen ({n} kalem)',
    draftNote: 'Taslak fiş: {n} kalem için müşteri kararı bekleniyor. Karar kaydedilince fiş güncellenir.',
    sigCustomer: 'Müşteri İmzası', sigStaff: 'Servis Kabul Görevlisi İmzası', noLog: 'Henüz onay kaydı yok.',
    printReceipt: 'Fişi Yazdır',
    receiptDue: 'Güncel Teslim Tarihi', receiptChannel: 'Onay Kanalı',
    receiptApproved: 'Onaylanan İşlemler (Yapılacak):', receiptRejected: 'Müşteri Tarafından Reddedilenler (Yapılmayacak — 0 TL):',
    receiptPending: 'Karar Bekleyen Kalemler:', receiptLog: 'Onay Kayıtları (İz Kaydı)',
    simNote: '[SİMÜLE EDİLDİ: WhatsApp/E-posta bildirimi ve veritabanı kaydı prototipte simüle edilmektedir]',

    // Teknisyen
    techTitle: '3. Teknisyen Ekranı — Arıza Kalemi ve Onarım Kilidi',
    roleOnlyTech: 'Arıza kalemi ekleme ve onarımı tamamlama işlemleri yalnızca <b>Teknik Servis Teknisyeni</b> rolünde yapılabilir. İşlem yapmak için üstten Teknik Servis Teknisyeni rolüne geçin.',
    approvedItems: 'Onaylanmış ve Onarıma Hazır Kalemler', noApproved: 'Henüz müşteri tarafından onaylanmış bir işlem kalemi bulunmuyor.',
    pendingItems: 'Onay Bekleyen veya Müşteri Tarafından Reddedilen Kalemler', noPending: 'Bekleyen veya reddedilen kalem yok.',
    addTitle: 'Yeni / Ek Arıza Kalemi Ekle', itemDesc: 'Arıza / İşlem Açıklaması', itemPh: 'Örn: Klavye değişimi veya şarj soketi onarımı',
    amount: 'Tutar (TL)', addItem: 'Arıza Kalemi Ekle',
    errItem: 'Lütfen işlem açıklaması ve 0\'dan büyük bir tutar girin.',
    addedFirst: 'Teşhis kalemi eklendi. İş emri "Onay Bekliyor" durumuna alındı; müşteri onayı gelene kadar onarım kilitli.',
    addedExtra: 'Yeni arıza kalemi eklendi. Fiyat artışı nedeniyle iş emri "Ek Onay Bekliyor" durumuna alındı ve onarım kilitlendi.',
    closedWO: 'Bu iş emri teslim edilerek kapatılmıştır; yeni kalem eklenemez. Cihaz tekrar gelirse Cihaz Kabul sekmesinden yeni iş emri açılmalıdır.',
    complete: 'Onarımı Tamamla (Teslime Hazır)',
    lockMsg: '<b>İŞ EMRİ KİLİTLİ (İyileştirme #2):</b> Fiyatı artıran onaylanmamış arıza kalemi bulunduğu için onarım tamamlanamaz. <b>Sırada ne yapılmalı?</b> Servis Kabul Görevlisi rolüne geçip İş Emri ve Onay sekmesinden müşteri onay/ret kararını kaydedin.',
    lockNoItems: '<b>Onarım başlatılamaz:</b> Önce teşhis sonucunu en az bir arıza kalemi olarak girin. Ardından müşteri onayı alınacaktır.',
    readyInfo: 'Onarım tamamlandı. Cihaz Servis Kabul Görevlisi tarafından müşteriye teslim edilmeyi bekliyor.',
    completed: 'Onarım tamamlandı. İş emri "Teslime Hazır" durumuna alındı; Servis Kabul Görevlisi cihazı teslim edebilir.',
    loadTest: 'Teslim öncesi 2 saatlik yük testi yapıldı ve cihaz kapanmadı (Yönetici politikası)',
    errLoadTest: 'Yönetici politikası gereği ısınma/kapanma onarımlarında teslim öncesi 2 saatlik yük testi onaylanmalıdır.',

    // KPI
    kpiTitle: '4. Yönetim KPI Raporu ve Operasyonel İzleme',
    kpiNote: 'Not: Aşağıdaki KPI değerleri Kasım 2026 örnek verileriyle hesaplanmıştır (Sample Data). Mevcut sistemde başlangıç değerleri (Baseline) henüz ölçülmemiştir.',
    kpiManagerOnly: 'Bu rapor <b>Atölye Yöneticisi</b> içindir. Politika değişikliği yalnızca Atölye Yöneticisi rolünde yapılabilir.',
    kpi1Title: 'KPI 1: Kayıtlı Müşteri Onayıyla Tamamlanan İş Emri Oranı',
    kpi2Title: 'KPI 2: 30 Gün İçinde Aynı Arızayla Geri Dönen Cihaz Oranı',
    target: 'Hedef', baseline: 'Başlangıç (Baseline): Henüz ölçülmedi',
    targetMet: 'Hedefe Ulaşıldı', targetMissed: 'Hedef Aşıldı',
    distTitle: 'Kasım 2026 — Tekrarlayan 4 Cihazın Arıza Dağılımı (Örnek Veri)',
    distCat: 'Arıza Kategorisi', distCount: 'Cihaz Sayısı', distShare: 'Pay (%)',
    catHeat: 'Isınma / Kapanma', catCharge: 'Şarj Soketi', distTotal: 'Toplam Tekrarlayan Cihaz',
    actionTitle: 'YÖNETİCİ AKSİYON ÖNERİSİ:',
    actionText: 'KPI 2 hedefi (%5 altı) aşıldı. Tekrarlayan 4 cihazın 3 tanesi ısınma/kapanma kategorisindedir. Teslim öncesi 2 saatlik zorunlu yük testi kuralını aktif edebilirsiniz.',
    policyLabel: 'Isınma onarımlarında teslim öncesi 2 saatlik yük testini zorunlu yap (Simüle Politika)',
    policyOn: 'Politika aktif edildi — Teknisyen ekranında ısınma/kapanma onarımları için yük testi onayı zorunlu olarak gösterilecektir.',
    liveTitle: 'Anlık Prototip Oturum Sayaçları (Mevcut İş Emirlerinden Dinamik Hesaplanır)',
    liveCol: 'Operasyonel Gösterge', liveVal: 'Anlık Değer',
    c_total: 'Toplam Kayıtlı İş Emri', c_waiting: 'Onay / Ek Onay Bekleyen İş Emri', c_repair: 'Onarımda veya Teslime Hazır İş Emri',
    c_delivered: 'Teslim Edilen İş Emri', c_rejected: 'Müşteri Tarafından Reddedilen Toplam Kalem', c_repeat: 'Önceki Onarıma Bağlanan (Tekrarlayan) İş Emri',
    c_rejectRate: 'Kalem Bazlı Müşteri Ret Oranı (izleme göstergesi)',
    liveKpiTitle: 'KPI Hesaplamasının Oturum Verisiyle Gösterimi',
    liveKpiCol: 'KPI', liveKpiFormula: 'Hesaplama', liveKpiResult: 'Sonuç',
    liveKpi1Formula: 'Tüm onaylı kalemleri kayıtlı onay taşıyan teslim edilmiş ücretli iş emri ÷ teslim edilen ücretli iş emri × 100',
    liveKpi2Formula: '30 gün içinde önceki onarıma bağlanarak yeniden açılan iş emri ÷ teslim edilen iş emri × 100',
    noCase: 'Uygun vaka yok',
    sampleNote: 'Üstteki kartlar rapordaki örnek veriyi gösterir; bu tablo ise prototipte yaptığınız işlemlerden canlı hesaplanır. Gerçek ölçüm sistem devreye alındıktan sonra yapılacaktır.',
  },

  en: {
    appTitle: 'TeknoFix - Work Order & Approval Prototype',
    appSub: 'Laptop repair workshop',
    activeRole: 'Active Role:',
    roleNow: 'Now:',
    hint_kabul: 'In this role you register devices, record the customer approval/rejection and deliver devices.',
    hint_teknisyen: 'In this role you add fault items and complete the repairs approved by the customer.',
    hint_yonetici: 'In this role you review the KPI report and manage workshop policies.',
    step1: 'Diagnosis', step2: 'Customer Approval', step2ek: 'Extra Approval', step3: 'Repair', step4: 'Ready', step5: 'Delivered',
    role_kabul: 'Service Desk Clerk',
    role_teknisyen: 'Repair Technician',
    role_yonetici: 'Workshop Manager',
    tab1: '1. Device Intake', tab2: '2. Work Order & Approval', tab3: '3. Technician View', tab4: '4. Management KPI Report',
    footer: 'ISE353 Systems Analysis and Design — Student Prototype (Database storage and WhatsApp/E-mail notifications are simulated.)',
    resetData: 'Reset prototype data',
    resetConfirm: 'All prototype data will return to its initial state. Are you sure?',
    resetDone: 'Prototype data has been reset.',

    st_TESHIS_BEKLIYOR: 'Awaiting Diagnosis', st_ONAY_BEKLIYOR: 'Awaiting Approval', st_EK_ONAY_BEKLIYOR: 'Awaiting Additional Approval',
    st_ONARIMDA: 'In Repair', st_TESLIME_HAZIR: 'Ready for Pickup', st_TESLIM_EDILDI: 'Delivered',
    it_ONAY_BEKLIYOR: 'Pending', it_ONAYLANDI: 'Approved', it_REDDEDILDI: 'Customer Rejected',
    type_ILK: 'Initial', type_EK: 'Additional',
    ch_whatsapp: 'WhatsApp Approval Message [SIMULATED]', ch_email: 'E-mail Approval [SIMULATED]', ch_banko: 'Signature at Service Desk',

    intakeTitle: '1. Device Intake & Repair History Lookup',
    serial: 'Device Serial Number', queryHistory: 'Check History',
    serialHint: 'To test a repeat fault, enter <code>SN-8849201</code> and press Check History.',
    model: 'Device Brand / Model', customer: 'Customer Name', complaint: 'Reported Fault / Complaint', dueDate: 'Estimated Delivery Date',
    phModel: 'e.g. Dell Latitude 5430', phCustomer: 'e.g. Mehmet D.', phComplaint: 'e.g. Overheating and sudden shutdown',
    createWO: 'Open New Work Order (#{id})',
    histWarn: '<b class="warn">WARNING: Work order #{id} for this serial number was closed {days} days ago!</b> <b>Previous work:</b> {work} (Delivered: {date}).',
    histWhat: '<b>What to do?</b> If the device came back with the same problem, keep the box below ticked to link it to the previous repair. Untick it if it is a different fault.',
    linkPrev: 'Link to previous repair #{id} (Repeat Fault)',
    openWarn: '<b class="warn">There is already an open work order for this device: #{id} ({status}).</b> A second record cannot be opened for the same device. Use the existing work order.',
    openGo: 'Open Existing Work Order',
    noHistory: 'No previous repair record was found for this serial number. The device will be registered as new.',
    errMissing: 'Please fill in the serial number, brand/model, customer name, complaint and delivery date fields.',
    errCheckFirst: 'A previous record exists for this serial number. Please review the warning below and press the button again.',
    errOpenExists: 'A new work order could not be opened because this device already has an open work order.',
    created: 'New Work Order #{id} has been created.',
    createdLinked: 'New Work Order #{id} has been created and linked to previous repair #{prev} (Repeat Fault).',
    openInApproval: 'Open in Work Order & Approval', openInTech: 'Open in Technician View',
    roleOnlyKabul: 'Device intake, customer approval/rejection and delivery can only be done in the <b>Service Desk Clerk</b> role. Switch to that role at the top to continue.',

    selectWO: 'Select Work Order:',
    device: 'Device', serialNo: 'Serial No', customerL: 'Customer', due: 'Promised Date', prevLink: 'Linked Previous Order',
    none: 'None (NULL)', approvedTotal: 'Approved Total Amount',

    approvalTitle: '2. Work Order Detail, Customer Approval & Partial Rejection',
    itemsTitle: 'Work Description ({n})',
    colNo: '#', colType: 'Type', colDesc: 'Work Description', colAmount: 'Price (TL)', colStatus: 'Approval Status', colAction: 'Action',
    approve: 'Approve', reject: 'Reject', selApprove: 'Selected: Approve', selReject: 'Selected: Reject',
    noItems: 'The technician has not entered any fault items for this work order yet. They will appear here after diagnosis.',
    decisionBox: 'Mandatory Delivery Date & Approval Channel (Improvement #1)',
    newDue: 'Updated Delivery Date (Required)', channel: 'Approval Channel',
    notified: 'The new delivery date was communicated to the customer',
    saveDecision: 'Save Customer Decision & Unlock Repair',
    errUndecided: 'Please choose Approve or Reject for every pending item.',
    errDate: 'Please enter a valid updated delivery date.',
    errNotified: 'Please check the updated delivery date and tick "The new delivery date was communicated to the customer".',
    saved: 'Customer decision saved. The work order moved to In Repair for the approved items and the technician lock was released.',
    savedNoRepair: 'Customer decision saved. Since no item was approved, the device is Ready for Pickup to be returned without repair.',
    deliver: 'Deliver Device & Close',
    delivered: 'Work Order #{id} has been delivered to the customer and closed.',
    infoWaitingTech: 'The repair is in progress at the technician. The delivery button will appear here when the technician completes the repair.',
    infoWaitingDiag: 'Customer approval cannot be recorded until the technician enters the diagnosis items.',
    infoClosed: 'This work order was delivered and closed on {date}.',

    receiptOp: 'Operational Output', receiptHeading: 'Customer Approval & Delivery Summary', receiptNo: 'Receipt No',
    colItem: 'Work', colDecision: 'Customer Decision', colPrice: 'Price', colEffect: 'Effect on Total',
    sumApproved: 'Approved ({n} items)', sumRejected: 'Rejected ({n} items)', sumPending: 'Awaiting decision ({n} items)',
    draftNote: 'Draft receipt: customer decision pending for {n} item(s). The receipt updates once the decision is saved.',
    sigCustomer: 'Customer Signature', sigStaff: 'Service Desk Clerk Signature', noLog: 'No approval records yet.',
    printReceipt: 'Print Receipt',
    receiptDue: 'Updated Delivery Date', receiptChannel: 'Approval Channel',
    receiptApproved: 'Approved Work (To Be Done):', receiptRejected: 'Rejected by Customer (Not Done — 0 TL):',
    receiptPending: 'Items Awaiting Decision:', receiptLog: 'Approval Records (Audit Trail)',
    simNote: '[SIMULATED: WhatsApp/E-mail notification and database storage are simulated in this prototype]',

    techTitle: '3. Technician View — Fault Items & Repair Lock',
    roleOnlyTech: 'Adding fault items and completing repairs can only be done in the <b>Repair Technician</b> role. Switch to that role at the top to continue.',
    approvedItems: 'Approved Items Ready for Repair', noApproved: 'No item has been approved by the customer yet.',
    pendingItems: 'Items Pending Approval or Rejected by Customer', noPending: 'No pending or rejected items.',
    addTitle: 'Add New / Additional Fault Item', itemDesc: 'Fault / Work Description', itemPh: 'e.g. Keyboard replacement or charging port repair',
    amount: 'Price (TL)', addItem: 'Add Fault Item',
    errItem: 'Please enter a description and a price greater than 0.',
    addedFirst: 'Diagnosis item added. The work order is now Awaiting Approval; the repair is locked until the customer approves.',
    addedExtra: 'New fault item added. Because the price increased, the work order is now Awaiting Additional Approval and the repair is locked.',
    closedWO: 'This work order has been delivered and closed; no new items can be added. If the device returns, open a new work order from Device Intake.',
    complete: 'Complete Repair (Ready for Pickup)',
    lockMsg: '<b>WORK ORDER LOCKED (Improvement #2):</b> The repair cannot be completed because there is an unapproved item that increases the price. <b>What next?</b> Switch to the Service Desk Clerk role and record the customer decision in the Work Order & Approval tab.',
    lockNoItems: '<b>Repair cannot start:</b> First enter the diagnosis as at least one fault item. Customer approval will then be requested.',
    readyInfo: 'The repair is complete. The device is waiting to be delivered to the customer by the Service Desk Clerk.',
    completed: 'Repair completed. The work order is Ready for Pickup; the Service Desk Clerk can deliver the device.',
    loadTest: 'A 2-hour load test was performed before delivery and the device did not shut down (manager policy)',
    errLoadTest: 'According to the manager policy, a 2-hour load test must be confirmed before completing overheating/shutdown repairs.',

    kpiTitle: '4. Management KPI Report & Operational Monitoring',
    kpiNote: 'Note: The KPI values below are calculated with November 2026 sample data. Baseline values have not been measured yet in the current process.',
    kpiManagerOnly: 'This report is intended for the <b>Workshop Manager</b>. Policy changes can only be made in the Workshop Manager role.',
    kpi1Title: 'KPI 1: Work Orders Completed with Recorded Customer Approval',
    kpi2Title: 'KPI 2: Devices Returned with the Same Fault Within 30 Days',
    target: 'Target', baseline: 'Baseline: Not yet measured',
    targetMet: 'Target Met', targetMissed: 'Target Missed',
    distTitle: 'November 2026 — Fault Distribution of the 4 Repeat Devices (Sample Data)',
    distCat: 'Fault Category', distCount: 'Devices', distShare: 'Share (%)',
    catHeat: 'Overheating / Shutdown', catCharge: 'Charging Port', distTotal: 'Total Repeat Devices',
    actionTitle: 'MANAGER ACTION SUGGESTION:',
    actionText: 'The KPI 2 target (below 5%) was missed. 3 of the 4 repeat devices are in the overheating/shutdown category. You can activate a mandatory 2-hour load test before delivery.',
    policyLabel: 'Require a 2-hour load test before delivery for overheating repairs (Simulated Policy)',
    policyOn: 'Policy activated — The technician view will require a load-test confirmation for overheating/shutdown repairs.',
    liveTitle: 'Live Prototype Session Counters (Calculated from Current Work Orders)',
    liveCol: 'Operational Indicator', liveVal: 'Current Value',
    c_total: 'Total Work Orders', c_waiting: 'Awaiting (Additional) Approval', c_repair: 'In Repair or Ready for Pickup',
    c_delivered: 'Delivered Work Orders', c_rejected: 'Total Items Rejected by Customers', c_repeat: 'Linked to Previous Repair (Repeat)',
    c_rejectRate: 'Item-Level Customer Rejection Rate (monitoring indicator)',
    liveKpiTitle: 'KPI Calculation with Session Data',
    liveKpiCol: 'KPI', liveKpiFormula: 'Calculation', liveKpiResult: 'Result',
    liveKpi1Formula: 'Delivered paid work orders whose approved items all have an approval record ÷ delivered paid work orders × 100',
    liveKpi2Formula: 'Work orders reopened and linked to a previous repair within 30 days ÷ delivered work orders × 100',
    noCase: 'No eligible cases',
    sampleNote: 'The cards above show the sample data from the report; this table is calculated live from the actions you take in the prototype. Real measurement will start after the system goes live.',
  },
};

/* ---------------------------- Yardımcılar ---------------------------- */
function pad(n) { return String(n).padStart(2, '0'); }
function isoDate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function addDays(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d + n);
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
}
function nowStamp() {
  const d = new Date();
  return `${isoDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function fmtDate(iso) {
  if (!iso) return '-';
  const [datePart, timePart] = iso.split(' ');
  const [y, m, d] = datePart.split('-');
  return `${d}.${m}.${y}${timePart ? ' ' + timePart : ''}`;
}
function daysBetween(a, b) {
  const pa = a.split('-').map(Number), pb = b.split('-').map(Number);
  return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
}
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function money(n) { return Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' TL'; }
function pct(num, den) {
  if (!den) return null;
  const v = Math.round((num / den) * 1000) / 10;
  return v.toLocaleString(state.lang === 'tr' ? 'tr-TR' : 'en-US');
}

/* ---------------------------- Başlangıç verisi ---------------------------- */
function seedData() {
  return {
    nextId: 1061,
    nextItemId: 10,
    policy: false,
    wos: [
      {
        id: 1042, serial: 'SN-8849201', model: 'Dell Latitude 5430', customer: 'Mehmet D.',
        complaint: { tr: 'Isınma ve ani kapanma', en: 'Overheating and sudden shutdown' },
        created: isoDate(-16), due: isoDate(-12), deliveredAt: isoDate(-12),
        status: 'TESLIM_EDILDI', prevId: null, channel: 'banko',
        items: [{ id: 1, type: 'ILK', desc: { tr: 'Fan Temizliği ve Termal Bakım', en: 'Fan Cleaning & Thermal Service' }, amount: 750, status: 'ONAYLANDI' }],
        log: [{ itemId: 1, decision: 'ONAYLANDI', channel: 'banko', time: isoDate(-15) + ' 11:20' }],
      },
      {
        id: 1055, serial: 'SN-7731045', model: 'Lenovo ThinkPad E15', customer: 'Ahmet Y.',
        complaint: { tr: 'Ekran kırık, yatay çizgiler mevcut', en: 'Cracked screen with horizontal lines' },
        created: isoDate(-3), due: isoDate(1), deliveredAt: null,
        status: 'EK_ONAY_BEKLIYOR', prevId: null, channel: 'whatsapp',
        items: [
          { id: 2, type: 'ILK', desc: { tr: 'Ekran Değişimi', en: 'Screen Replacement' }, amount: 3000, status: 'ONAYLANDI' },
          { id: 3, type: 'EK', desc: { tr: 'Sağ Menteşe Onarımı', en: 'Right Hinge Repair' }, amount: 600, status: 'ONAY_BEKLIYOR' },
          { id: 4, type: 'EK', desc: { tr: 'Yeni Batarya Takımı', en: 'New Battery Replacement' }, amount: 1200, status: 'ONAY_BEKLIYOR' },
        ],
        log: [{ itemId: 2, decision: 'ONAYLANDI', channel: 'whatsapp', time: isoDate(-2) + ' 15:05' }],
      },
      {
        id: 1058, serial: 'SN-5520190', model: 'Asus Vivobook 15', customer: 'Zeynep K.',
        complaint: { tr: 'Sistem çok yavaş, SSD yükseltme talebi', en: 'System very slow, SSD upgrade request' },
        created: isoDate(-1), due: isoDate(3), deliveredAt: null,
        status: 'ONAY_BEKLIYOR', prevId: null, channel: null,
        items: [{ id: 5, type: 'ILK', desc: { tr: 'SSD Değişimi ve Sistem Kurulumu', en: 'SSD Replacement & OS Installation' }, amount: 2200, status: 'ONAY_BEKLIYOR' }],
        log: [],
      },
    ],
  };
}

/* ---------------------------- Durum (state) ---------------------------- */
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* localStorage kullanılamıyorsa bellekte çalışır */ }
  return seedData();
}
function saveData() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data)); } catch (e) { /* yoksay */ }
}
function emptyIntake() {
  return { serial: '', model: '', customer: '', complaint: '', due: isoDate(3), linkPrev: true, lookup: null, bad: false };
}

const state = {
  lang: 'tr',
  role: 'kabul',
  tab: 1,
  data: loadData(),
  intake: emptyIntake(),
  selApproval: 1055,
  selTech: 1055,
  decisions: {},   // { woId: { itemId: 'ONAYLANDI' | 'REDDEDILDI' } }
  dform: {},       // { woId: { due, channel, notified } }
  techForm: { desc: '', amount: '' },
  loadTest: {},    // { woId: true }
  flash: null,     // { tab, type, html, actions }
};

function t(key, params) {
  let s = (I18N[state.lang] && I18N[state.lang][key]) ?? I18N.tr[key] ?? key;
  if (params) for (const k in params) s = s.split(`{${k}}`).join(params[k]);
  return s;
}
function txt(v) { return (v && typeof v === 'object') ? (v[state.lang] || v.tr) : (v ?? ''); }
function getWO(id) { return state.data.wos.find(w => w.id === Number(id)); }
function sortedWOs() { return [...state.data.wos].sort((a, b) => b.id - a.id); }
function approvedTotal(wo) { return wo.items.filter(i => i.status === 'ONAYLANDI').reduce((s, i) => s + Number(i.amount), 0); }
function pendingItems(wo) { return wo.items.filter(i => i.status === 'ONAY_BEKLIYOR'); }
function isHeatCase(wo) { return /[ıiIİ]s[ıi]nma|kapanma|overheat|shutdown/i.test(txt(wo.complaint)); }
function dis(cond) { return cond ? 'disabled' : ''; }
function setFlash(tab, type, html, actions) { state.flash = { tab, type, html, actions: actions || [] }; }

/* ---------------------------- Rozetler ---------------------------- */
const WO_BADGE = {
  TESHIS_BEKLIYOR: 'b-gray', ONAY_BEKLIYOR: 'b-yellow', EK_ONAY_BEKLIYOR: 'b-red',
  ONARIMDA: 'b-blue', TESLIME_HAZIR: 'b-green', TESLIM_EDILDI: 'b-green',
};
const ITEM_BADGE = { ONAY_BEKLIYOR: 'b-yellow', ONAYLANDI: 'b-green', REDDEDILDI: 'b-red' };
function woBadge(wo) { return `<span class="badge ${WO_BADGE[wo.status]}">${t('st_' + wo.status)}</span>`; }
function itemBadge(it) { return `<span class="badge ${ITEM_BADGE[it.status]}">${t('it_' + it.status)}</span>`; }
/* ---------------------------- SVG ikonlar (çizgi stili) ---------------------------- */
const ICON_PATHS = {
  laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  desk: '<path d="M3 18h18"/><path d="M5 18a7 7 0 0 1 14 0"/><path d="M12 11V8"/><path d="M10 8h4"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  trend: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  bars: '<path d="M3 21h18"/><rect x="5" y="11" width="3" height="7" rx="1"/><rect x="10.5" y="6" width="3" height="12" rx="1"/><rect x="16" y="13" width="3" height="5" rx="1"/>',
  warn: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  okCircle: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
  xCircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  printer: '<path d="M6 9V2h12v7"/><rect x="6" y="14" width="12" height="8"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  receipt: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
};
function icon(name, size = 16) {
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]}</svg>`;
}

const ALERT_ICON = { yellow: 'warn', green: 'okCircle', red: 'xCircle', gray: 'info', blue: 'info' };
function alertBox(type, html, style, iconName) {
  return `<div class="alert alert-${type}"${style ? ` style="${style}"` : ''}><span class="a-ico">${icon(iconName || ALERT_ICON[type], 18)}</span><div class="a-body">${html}</div></div>`;
}

/* ---------------------------- Çizim (render) ---------------------------- */
function render() {
  document.documentElement.lang = state.lang;
  document.title = t('appTitle');
  const app = document.getElementById('app');
  const content = [null, renderIntake, renderApproval, renderTech, renderKPI][state.tab]();
  app.innerHTML = renderHeader() + renderTabs() + `<div class="content t${state.tab}">${content}</div>` + renderFooter();
}

const ROLE_ICON = { kabul: 'desk', teknisyen: 'wrench', yonetici: 'trend' };
const TAB_ICON = { 1: 'inbox', 2: 'clipboard', 3: 'wrench', 4: 'bars' };

function renderHeader() {
  const roles = ['kabul', 'teknisyen', 'yonetici'];
  return `
  <div class="header">
    <h1><span class="logo">${icon('laptop', 20)}</span><span>${t('appTitle')}<small>${t('appSub')}</small></span></h1>
    <div class="header-right">
      <label for="roleSel">${t('activeRole')}</label>
      <select id="roleSel" class="inp" style="width:auto" data-action="role">
        ${roles.map(r => `<option value="${r}" ${state.role === r ? 'selected' : ''}>${t('role_' + r)}</option>`).join('')}
      </select>
      <div class="lang">
        <button data-action="lang" data-lang="tr" class="${state.lang === 'tr' ? 'on' : ''}">TR</button>
        <button data-action="lang" data-lang="en" class="${state.lang === 'en' ? 'on' : ''}">EN</button>
      </div>
    </div>
  </div>
  <div class="role-bar role-${state.role}">
    <span class="role-chip">${icon(ROLE_ICON[state.role], 14)} ${t('roleNow')} ${t('role_' + state.role)}</span>
    <span>${t('hint_' + state.role)}</span>
  </div>`;
}

function renderTabs() {
  return `<div class="tabs">${[1, 2, 3, 4].map(n =>
    `<button data-action="tab" data-tab="${n}" class="${state.tab === n ? 'on' : ''}"><span class="ico">${icon(TAB_ICON[n], 15)}</span>${t('tab' + n)}</button>`).join('')}</div>`;
}

function renderFooter() {
  return `<div class="footer"><span>${t('footer')}</span><button class="link-btn" data-action="reset">${t('resetData')}</button></div>`;
}

function flashHtml() {
  const f = state.flash;
  if (!f || f.tab !== state.tab) return '';
  if (!f.actions.length) return alertBox(f.type, f.html);
  const btns = f.actions.map(a =>
    `<button class="btn btn-blue btn-sm" data-action="goto" data-tab="${a.tab}" data-wo="${a.wo}">${a.label}</button>`).join('');
  return `<div class="alert alert-${f.type} with-actions"><span class="a-ico">${icon(ALERT_ICON[f.type], 18)}</span><div class="a-body"><span>${f.html}</span><span class="btn-row">${btns}</span></div></div>`;
}

function stepsHtml(wo) {
  const order = ['TESHIS_BEKLIYOR', 'ONAY_BEKLIYOR', 'ONARIMDA', 'TESLIME_HAZIR', 'TESLIM_EDILDI'];
  const isExtra = wo.status === 'EK_ONAY_BEKLIYOR';
  const cur = isExtra ? 1 : order.indexOf(wo.status);
  const names = [t('step1'), isExtra ? t('step2ek') : t('step2'), t('step3'), t('step4'), t('step5')];
  const lastDone = wo.status === 'TESLIM_EDILDI';
  return `<div class="steps">${names.map((n, i) => {
    let cls = i < cur || (lastDone && i === cur) ? 'done' : i === cur ? 'now' : '';
    if (cls === 'now' && isExtra) cls += ' alarm';
    const dot = cls.startsWith('done') ? icon('check', 14) : i + 1;
    return `<div class="step ${cls}"><span class="dot">${dot}</span><span class="name">${n}</span>${i < names.length - 1 ? '<span class="line"></span>' : ''}</div>`;
  }).join('')}</div>`;
}

function woSelect(selected, action) {
  return `<select class="inp sel-wo" data-action="${action}">
    ${sortedWOs().map(w => `<option value="${w.id}" ${w.id === selected ? 'selected' : ''}>#${w.id} — ${esc(w.model)} (${t('st_' + w.status)})</option>`).join('')}
  </select>`;
}

function woHeaderCard(wo, action) {
  return `<div class="card soft"><div class="row" style="justify-content:space-between;flex-wrap:wrap">
    <div class="row"><label class="lbl" style="margin:0">${t('selectWO')}</label>${woSelect(wo.id, action)}</div>
    ${woBadge(wo)}</div>${stepsHtml(wo)}</div>`;
}

function prevLinkHtml(wo) {
  return wo.prevId ? `<span class="badge b-orange">${icon('link', 12)} #${wo.prevId}</span>` : t('none');
}

/* ---------- 1. Cihaz Kabul ---------- */
function renderIntake() {
  const f = state.intake;
  const canAct = state.role === 'kabul';
  let h = `<h2>${t('intakeTitle')}</h2>` + flashHtml();
  if (!canAct) h += alertBox('gray', t('roleOnlyKabul'));

  h += `<div class="card">
    <label class="lbl" for="f-serial">${t('serial')} <span class="req">*</span></label>
    <div class="row">
      <input id="f-serial" class="inp grow ${f.bad && !f.serial.trim() ? 'bad' : ''}" data-field="serial" value="${esc(f.serial)}" placeholder="SN-8849201" ${dis(!canAct)}>
      <button class="btn btn-gray" data-action="lookup" ${dis(!canAct)}>${t('queryHistory')}</button>
    </div>
    <div class="hint">${t('serialHint')}</div>`;

  if (f.lookup) {
    const L = f.lookup;
    if (L.type === 'prev') {
      const p = getWO(L.woId);
      h += alertBox('yellow', `
        ${t('histWarn', { id: p.id, days: daysBetween(p.deliveredAt, isoDate()), work: esc(p.items.map(i => txt(i.desc)).join(', ')), date: fmtDate(p.deliveredAt) })}<br>
        ${t('histWhat')}
        <label class="check"><input type="checkbox" data-action="linkPrev" ${f.linkPrev ? 'checked' : ''} ${dis(!canAct)}> ${t('linkPrev', { id: p.id })}</label>`, 'margin:14px 0 0');
    } else if (L.type === 'open') {
      const o = getWO(L.woId);
      h += `<div class="alert alert-red with-actions" style="margin:14px 0 0"><span class="a-ico">${icon('xCircle', 18)}</span><div class="a-body"><span>${t('openWarn', { id: o.id, status: t('st_' + o.status) })}</span>
        <button class="btn btn-blue btn-sm" data-action="goto" data-tab="2" data-wo="${o.id}">${t('openGo')}</button></div></div>`;
    } else {
      h += alertBox('blue', t('noHistory'), 'margin:14px 0 0');
    }
  }

  const field = (key, label, ph, type = 'text') => `
    <div><label class="lbl" for="f-${key}">${label} <span class="req">*</span></label>
    <input id="f-${key}" type="${type}" class="inp ${f.bad && !String(f[key]).trim() ? 'bad' : ''}" data-field="${key}" value="${esc(f[key])}" placeholder="${esc(ph)}" ${dis(!canAct)}></div>`;

  h += `<div class="sep"></div><div class="grid2">
      ${field('model', t('model'), t('phModel'))}
      ${field('customer', t('customer'), t('phCustomer'))}
      ${field('complaint', t('complaint'), t('phComplaint'))}
      ${field('due', t('dueDate'), '', 'date')}
    </div>
    <div class="sep"></div>
    <button class="btn btn-blue" data-action="createWO" ${dis(!canAct)}>${t('createWO', { id: state.data.nextId })}</button>
  </div>`;
  return h;
}

function doLookup(serial) {
  const s = serial.trim().toUpperCase();
  const f = state.intake;
  const matches = state.data.wos.filter(w => w.serial.toUpperCase() === s);
  const open = matches.find(w => w.status !== 'TESLIM_EDILDI');
  if (open) { f.lookup = { serial: s, type: 'open', woId: open.id }; return f.lookup; }
  const prev = matches.filter(w => w.status === 'TESLIM_EDILDI').sort((a, b) => (b.deliveredAt || '').localeCompare(a.deliveredAt || '') || b.id - a.id)[0];
  if (prev) {
    f.lookup = { serial: s, type: 'prev', woId: prev.id };
    f.linkPrev = true;
    if (!f.model.trim()) f.model = prev.model;
    if (!f.customer.trim()) f.customer = prev.customer;
    return f.lookup;
  }
  f.lookup = { serial: s, type: 'none' };
  return f.lookup;
}

function createWO() {
  const f = state.intake;
  const serial = f.serial.trim().toUpperCase();
  if (!serial || !f.model.trim() || !f.customer.trim() || !f.complaint.trim() || !f.due) {
    f.bad = true;
    if (serial && (!f.lookup || f.lookup.serial !== serial)) doLookup(serial);
    setFlash(1, 'yellow', t('errMissing'));
    return;
  }
  if (!f.lookup || f.lookup.serial !== serial) {
    const L = doLookup(serial);
    if (L.type !== 'none') { setFlash(1, 'yellow', t('errCheckFirst')); return; }
  }
  if (f.lookup.type === 'open') { setFlash(1, 'red', t('errOpenExists')); return; }

  const d = state.data;
  const prevId = f.lookup.type === 'prev' && f.linkPrev ? f.lookup.woId : null;
  const wo = {
    id: d.nextId++, serial, model: f.model.trim(), customer: f.customer.trim(), complaint: f.complaint.trim(),
    created: isoDate(), due: f.due, deliveredAt: null, status: 'TESHIS_BEKLIYOR', prevId, channel: null, items: [], log: [],
  };
  d.wos.push(wo);
  saveData();
  state.intake = emptyIntake();
  state.selApproval = wo.id;
  state.selTech = wo.id;
  setFlash(1, 'green', prevId ? t('createdLinked', { id: wo.id, prev: prevId }) : t('created', { id: wo.id }), [
    { tab: 2, wo: wo.id, label: t('openInApproval') },
    { tab: 3, wo: wo.id, label: t('openInTech') },
  ]);
}

/* ---------- 2. İş Emri ve Onay ---------- */
function getDform(wo) {
  if (!state.dform[wo.id]) {
    const hasExtra = pendingItems(wo).some(i => i.type === 'EK');
    state.dform[wo.id] = { due: hasExtra ? addDays(wo.due, 2) : wo.due, channel: 'whatsapp', notified: false };
  }
  return state.dform[wo.id];
}

function renderApproval() {
  const wo = getWO(state.selApproval) || sortedWOs()[0];
  state.selApproval = wo.id;
  const canAct = state.role === 'kabul';
  const decidable = ['ONAY_BEKLIYOR', 'EK_ONAY_BEKLIYOR'].includes(wo.status);
  const dec = state.decisions[wo.id] || {};

  let h = `<h2>${t('approvalTitle')}</h2>` + woHeaderCard(wo, 'selApproval') + flashHtml();
  if (!canAct) h += alertBox('gray', t('roleOnlyKabul'));

  h += `<div class="card"><div class="grid3 info-grid">
    <div><b>${t('device')}</b> ${esc(wo.model)}</div>
    <div><b>${t('serialNo')}</b> ${esc(wo.serial)}</div>
    <div><b>${t('customerL')}</b> ${esc(wo.customer)}</div>
    <div><b>${t('due')}</b> ${fmtDate(wo.due)}</div>
    <div><b>${t('prevLink')}</b> ${prevLinkHtml(wo)}</div>
    <div class="total"><b>${t('approvedTotal')}</b> <strong>${money(approvedTotal(wo))}</strong></div>
  </div></div>`;

  h += `<div class="card"><h3>${t('itemsTitle', { n: wo.items.length })}</h3>`;
  if (!wo.items.length) {
    h += `<p class="muted">${t('noItems')}</p>`;
  } else {
    h += `<table><thead><tr><th>${t('colNo')}</th><th>${t('colType')}</th><th>${t('colDesc')}</th><th class="num">${t('colAmount')}</th><th>${t('colStatus')}</th><th>${t('colAction')}</th></tr></thead><tbody>`;
    wo.items.forEach((it, idx) => {
      const rej = it.status === 'REDDEDILDI';
      let action = '-';
      if (it.status === 'ONAY_BEKLIYOR' && decidable) {
        const d = dec[it.id];
        const okBtn = d === 'ONAYLANDI'
          ? `<button class="btn btn-sm btn-sel-ok" data-action="decide" data-item="${it.id}" data-val="ONAYLANDI" ${dis(!canAct)}>${t('selApprove')}</button>`
          : `<button class="btn btn-sm btn-white ok" data-action="decide" data-item="${it.id}" data-val="ONAYLANDI" ${dis(!canAct)}>${icon('check', 13)} ${t('approve')}</button>`;
        const noBtn = d === 'REDDEDILDI'
          ? `<button class="btn btn-sm btn-sel-no" data-action="decide" data-item="${it.id}" data-val="REDDEDILDI" ${dis(!canAct)}>${t('selReject')}</button>`
          : `<button class="btn btn-sm btn-white no" data-action="decide" data-item="${it.id}" data-val="REDDEDILDI" ${dis(!canAct)}>${icon('x', 13)} ${t('reject')}</button>`;
        action = `<div class="btn-row">${okBtn}${noBtn}</div>`;
      }
      h += `<tr class="${rej ? 'rejected' : ''}">
        <td>${idx + 1}</td><td>${t('type_' + it.type)}</td>
        <td><span class="${rej ? 'strike' : ''}">${esc(txt(it.desc))}</span></td>
        <td class="num"><span class="${rej ? 'strike' : ''}">${money(it.amount)}</span>${rej ? '<span class="sub">(0 TL)</span>' : ''}</td>
        <td>${itemBadge(it)}</td><td>${action}</td></tr>`;
    });
    h += `</tbody></table>`;
  }

  if (decidable && pendingItems(wo).length) {
    const df = getDform(wo);
    h += `<div class="decision"><h4>${t('decisionBox')}</h4><div class="grid2">
      <div><label class="lbl" for="d-due">${t('newDue')} <span class="req">*</span></label>
        <input id="d-due" type="date" class="inp" data-dfield="due" value="${esc(df.due)}" ${dis(!canAct)}></div>
      <div><label class="lbl" for="d-ch">${t('channel')}</label>
        <select id="d-ch" class="inp" data-dfield="channel" ${dis(!canAct)}>
          ${['whatsapp', 'email', 'banko'].map(c => `<option value="${c}" ${df.channel === c ? 'selected' : ''}>${t('ch_' + c)}</option>`).join('')}
        </select></div></div>
      <label class="check"><input type="checkbox" data-dfield="notified" ${df.notified ? 'checked' : ''} ${dis(!canAct)}> ${t('notified')}</label>
    </div>
    <button class="btn btn-blue" data-action="saveDecision" ${dis(!canAct)}>${t('saveDecision')}</button>`;
  } else if (wo.status === 'TESLIME_HAZIR') {
    h += `<div style="margin-top:14px"><button class="btn btn-green" data-action="deliver" ${dis(!canAct)}>${t('deliver')}</button></div>`;
  } else if (wo.status === 'ONARIMDA') {
    h += `<div style="margin-top:14px">${alertBox('blue', t('infoWaitingTech'))}</div>`;
  } else if (wo.status === 'TESHIS_BEKLIYOR') {
    h += `<div style="margin-top:14px">${alertBox('gray', t('infoWaitingDiag'))}</div>`;
  } else if (wo.status === 'TESLIM_EDILDI') {
    h += `<div style="margin-top:14px">${alertBox('green', t('infoClosed', { date: fmtDate(wo.deliveredAt) }))}</div>`;
  }
  h += `</div>`;

  h += renderReceipt(wo);
  return h;
}

function renderReceipt(wo) {
  const approved = wo.items.filter(i => i.status === 'ONAYLANDI');
  const rejected = wo.items.filter(i => i.status === 'REDDEDILDI');
  const pending = pendingItems(wo);
  const sum = arr => arr.reduce((s, i) => s + Number(i.amount), 0);
  const itemName = id => { const it = wo.items.find(i => i.id === id); return it ? esc(txt(it.desc)) : '#' + id; };
  const rowCls = { ONAYLANDI: 'r-ok', REDDEDILDI: 'r-rej', ONAY_BEKLIYOR: 'r-pend' };
  const effect = it => it.status === 'ONAYLANDI' ? money(it.amount) : it.status === 'REDDEDILDI' ? '0 TL' : '—';

  const rows = wo.items.length ? wo.items.map((it, idx) => `
      <tr class="${rowCls[it.status]}">
        <td>${idx + 1}</td>
        <td><span class="desc">${esc(txt(it.desc))}</span><span class="sub">${t('type_' + it.type)}</span></td>
        <td>${itemBadge(it)}</td>
        <td class="num"><span class="price">${money(it.amount)}</span></td>
        <td class="num"><b>${effect(it)}</b></td>
      </tr>`).join('')
    : `<tr><td colspan="5" class="muted">${t('noItems')}</td></tr>`;

  const trail = wo.log.length
    ? `<ul class="timeline">${wo.log.map(l => `<li class="${l.decision === 'ONAYLANDI' ? 'ok' : 'no'}">
        <span class="when">${icon('clock', 12)} ${fmtDate(l.time)}</span>
        <span><b>${itemName(l.itemId)}</b> — ${t('it_' + l.decision)} <span class="muted">· ${t('ch_' + l.channel)}</span></span></li>`).join('')}</ul>`
    : `<p class="muted">${t('noLog')}</p>`;

  return `<div class="receipt">
    <div class="receipt-top">
      <div>
        <div class="eyebrow">${t('receiptOp')}</div>
        <h4>${icon('receipt', 18)} ${t('receiptHeading')}</h4>
      </div>
      <div class="receipt-no">
        <span>${t('receiptNo')}</span><b>#${wo.id}</b>
      </div>
      <button class="btn btn-sm receipt-print no-print" data-action="print">${icon('printer', 14)} ${t('printReceipt')}</button>
    </div>

    ${pending.length ? `<div class="draft">${icon('clock', 14)} ${t('draftNote', { n: pending.length })}</div>` : ''}

    <div class="receipt-body">
      <div class="meta">
        <div><span>${t('customerL')}</span>${esc(wo.customer)}</div>
        <div><span>${t('device')}</span>${esc(wo.model)}</div>
        <div><span>${t('serialNo')}</span>${esc(wo.serial)}</div>
        <div><span>${t('receiptDue')}</span>${fmtDate(wo.due)}</div>
        <div><span>${t('receiptChannel')}</span>${wo.channel ? t('ch_' + wo.channel) : '—'}</div>
        <div><span>${t('colStatus')}</span>${woBadge(wo)}</div>
      </div>

      <table class="r-table">
        <thead><tr><th>#</th><th>${t('colItem')}</th><th>${t('colDecision')}</th><th class="num">${t('colPrice')}</th><th class="num">${t('colEffect')}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>

      <div class="r-grid">
        <div class="trail"><h5>${t('receiptLog')}</h5>${trail}</div>
        <div class="totals">
          <div class="line"><span>${t('sumApproved', { n: approved.length })}</span><span>${money(sum(approved))}</span></div>
          <div class="line rej"><span>${t('sumRejected', { n: rejected.length })}</span><span><s>${money(sum(rejected))}</s> 0 TL</span></div>
          ${pending.length ? `<div class="line pend"><span>${t('sumPending', { n: pending.length })}</span><span>${money(sum(pending))}</span></div>` : ''}
          <div class="grand"><span>${t('approvedTotal')}</span><b>${money(approvedTotal(wo))}</b></div>
        </div>
      </div>

      <div class="sign">
        <div>${t('sigCustomer')}</div>
        <div>${t('sigStaff')}</div>
      </div>
      <div class="sim">${t('simNote')}</div>
    </div>
  </div>`;
}

function saveDecision() {
  const wo = getWO(state.selApproval);
  const pend = pendingItems(wo);
  const dec = state.decisions[wo.id] || {};
  const df = getDform(wo);
  if (pend.some(i => !dec[i.id])) { setFlash(2, 'yellow', t('errUndecided')); return; }
  if (!df.due) { setFlash(2, 'yellow', t('errDate')); return; }
  if (!df.notified) { setFlash(2, 'yellow', t('errNotified')); return; }

  const time = nowStamp();
  pend.forEach(i => {
    i.status = dec[i.id];
    wo.log.push({ itemId: i.id, decision: i.status, channel: df.channel, time });
  });
  wo.due = df.due;
  wo.channel = df.channel;
  const anyApproved = wo.items.some(i => i.status === 'ONAYLANDI');
  wo.status = anyApproved ? 'ONARIMDA' : 'TESLIME_HAZIR';
  delete state.decisions[wo.id];
  delete state.dform[wo.id];
  saveData();
  setFlash(2, 'green', anyApproved ? t('saved') : t('savedNoRepair'));
}

function deliver() {
  const wo = getWO(state.selApproval);
  if (wo.status !== 'TESLIME_HAZIR') return;
  wo.status = 'TESLIM_EDILDI';
  wo.deliveredAt = isoDate();
  saveData();
  setFlash(2, 'green', t('delivered', { id: wo.id }));
}

/* ---------- 3. Teknisyen Ekranı ---------- */
function renderTech() {
  const wo = getWO(state.selTech) || sortedWOs()[0];
  state.selTech = wo.id;
  const canAct = state.role === 'teknisyen';
  const closed = wo.status === 'TESLIM_EDILDI';
  const approved = wo.items.filter(i => i.status === 'ONAYLANDI');
  const other = wo.items.filter(i => i.status !== 'ONAYLANDI');
  const pend = pendingItems(wo);

  let h = `<h2>${t('techTitle')}</h2>` + woHeaderCard(wo, 'selTech') + flashHtml();
  if (!canAct) h += alertBox('gray', t('roleOnlyTech'));

  h += `<div class="card"><div class="grid3 info-grid">
      <div><b>${t('device')}</b> ${esc(wo.model)}</div>
      <div><b>${t('serialNo')}</b> ${esc(wo.serial)}</div>
      <div><b>${t('prevLink')}</b> ${prevLinkHtml(wo)}</div>
    </div>
    <div class="info-grid" style="margin-top:10px"><div><b>${t('complaint')}</b> ${esc(txt(wo.complaint))}</div></div></div>`;

  const table = (rows, emptyText) => rows.length ? `<table><thead><tr><th>${t('colType')}</th><th>${t('colDesc')}</th><th class="num">${t('colAmount')}</th><th>${t('colStatus')}</th></tr></thead><tbody>
      ${rows.map(it => { const rej = it.status === 'REDDEDILDI'; return `<tr class="${rej ? 'rejected' : ''}"><td>${t('type_' + it.type)}</td>
        <td><span class="${rej ? 'strike' : ''}">${it.status === 'ONAYLANDI' ? '<b>' + esc(txt(it.desc)) + '</b>' : esc(txt(it.desc))}</span></td>
        <td class="num">${money(it.amount)}</td><td>${itemBadge(it)}</td></tr>`; }).join('')}
    </tbody></table>` : `<p class="muted">${emptyText}</p>`;

  h += `<div class="card"><h3>${t('approvedItems')}</h3>${table(approved, t('noApproved'))}
    <h3 class="mt">${t('pendingItems')}</h3>${table(other, t('noPending'))}</div>`;

  if (closed) {
    h += alertBox('gray', t('closedWO'));
  } else {
    const tf = state.techForm;
    h += `<div class="card soft"><h3>${t('addTitle')}</h3><div class="grid2">
        <div><label class="lbl" for="t-desc">${t('itemDesc')}</label>
          <input id="t-desc" class="inp" data-tfield="desc" value="${esc(tf.desc)}" placeholder="${esc(t('itemPh'))}" ${dis(!canAct)}></div>
        <div><label class="lbl" for="t-amount">${t('amount')}</label>
          <input id="t-amount" type="number" min="1" step="any" class="inp" data-tfield="amount" value="${esc(tf.amount)}" placeholder="750" ${dis(!canAct)}></div>
      </div>
      <div style="margin-top:10px"><button class="btn btn-blue" data-action="addItem" ${dis(!canAct)}>${t('addItem')}</button></div></div>`;

    const needLoadTest = state.data.policy && isHeatCase(wo) && wo.status === 'ONARIMDA';
    const canComplete = canAct && wo.status === 'ONARIMDA' && !pend.length && approved.length > 0 && (!needLoadTest || state.loadTest[wo.id]);
    h += `<div class="card">`;
    if (needLoadTest) {
      h += `<label class="check" style="margin:0 0 10px"><input type="checkbox" data-action="loadTest" ${state.loadTest[wo.id] ? 'checked' : ''} ${dis(!canAct)}> ${t('loadTest')}</label>`;
    }
    h += `<button class="btn btn-green" data-action="complete" ${dis(!canComplete)}>${t('complete')}</button>`;
    const m = 'margin:14px 0 0';
    if (pend.length) h += alertBox('red', t('lockMsg'), m, 'lock');
    else if (wo.status === 'TESHIS_BEKLIYOR') h += alertBox('yellow', t('lockNoItems'), m);
    else if (wo.status === 'TESLIME_HAZIR') h += alertBox('green', t('readyInfo'), m);
    else if (needLoadTest && !state.loadTest[wo.id]) h += alertBox('yellow', t('errLoadTest'), m);
    h += `</div>`;
  }
  return h;
}

function addItem() {
  const wo = getWO(state.selTech);
  if (wo.status === 'TESLIM_EDILDI') return;
  const desc = state.techForm.desc.trim();
  const amount = parseFloat(String(state.techForm.amount).replace(',', '.'));
  if (!desc || !(amount > 0)) { setFlash(3, 'yellow', t('errItem')); return; }

  const diagnosisPhase = ['TESHIS_BEKLIYOR', 'ONAY_BEKLIYOR'].includes(wo.status);
  wo.items.push({ id: state.data.nextItemId++, type: diagnosisPhase ? 'ILK' : 'EK', desc, amount, status: 'ONAY_BEKLIYOR' });
  wo.status = diagnosisPhase ? 'ONAY_BEKLIYOR' : 'EK_ONAY_BEKLIYOR';
  delete state.dform[wo.id];
  state.techForm = { desc: '', amount: '' };
  saveData();
  setFlash(3, diagnosisPhase ? 'yellow' : 'green', diagnosisPhase ? t('addedFirst') : t('addedExtra'));
}

function completeRepair() {
  const wo = getWO(state.selTech);
  if (wo.status !== 'ONARIMDA' || pendingItems(wo).length) return;
  if (state.data.policy && isHeatCase(wo) && !state.loadTest[wo.id]) { setFlash(3, 'yellow', t('errLoadTest')); return; }
  wo.status = 'TESLIME_HAZIR';
  saveData();
  setFlash(3, 'green', t('completed'));
}

/* ---------- 4. Yönetim KPI Raporu ---------- */
function renderKPI() {
  const d = state.data;
  const isMgr = state.role === 'yonetici';
  let h = `<h2>${t('kpiTitle')}</h2>` + flashHtml();
  if (!isMgr) h += alertBox('gray', t('kpiManagerOnly'));
  h += alertBox('gray', t('kpiNote'));

  h += `<div class="kpi-grid">
    <div class="kpi-card good"><h4>${icon('okCircle', 16)} ${t('kpi1Title')}</h4>
      <div class="kpi-val ok">%100 <small>(40 / 40)</small></div>
      <div class="bar"><span class="ok" style="width:100%"></span><i class="target" style="left:calc(100% - 3px)" title="${t('target')}"></i></div>
      <div class="kpi-foot"><span>${t('target')}: %100</span><span class="badge b-green">${t('targetMet')}</span></div>
      <div class="muted" style="margin-top:6px">${t('baseline')}</div></div>
    <div class="kpi-card badc"><h4>${icon('warn', 16)} ${t('kpi2Title')}</h4>
      <div class="kpi-val bad">%10 <small>(4 / 40)</small></div>
      <div class="bar"><span class="bad" style="width:10%"></span><i class="target" style="left:5%" title="${t('target')}"></i></div>
      <div class="kpi-foot"><span>${t('target')}: &lt;%5</span><span class="badge b-red">${t('targetMissed')}</span></div>
      <div class="muted" style="margin-top:6px">${t('baseline')}</div></div>
  </div>`;

  h += `<div class="card"><h3>${t('distTitle')}</h3><table>
    <thead><tr><th>${t('distCat')}</th><th class="num">${t('distCount')}</th><th class="num">${t('distShare')}</th></tr></thead>
    <tbody><tr><td>${t('catHeat')}</td><td class="num">3</td><td class="num">%75</td></tr>
      <tr><td>${t('catCharge')}</td><td class="num">1</td><td class="num">%25</td></tr>
      <tr><td><b>${t('distTotal')}</b></td><td class="num"><b>4</b></td><td class="num"><b>%100</b></td></tr></tbody></table></div>`;

  h += alertBox('yellow', `<b>${t('actionTitle')}</b> ${t('actionText')}
    <label class="check"><input type="checkbox" data-action="policy" ${d.policy ? 'checked' : ''} ${dis(!isMgr)}> ${t('policyLabel')}</label>
    ${d.policy ? `<div class="small" style="color:#047857;font-weight:700;margin-top:6px">${icon('check', 14)} ${t('policyOn')}</div>` : ''}`, null, 'target');

  // Canlı sayaçlar
  const wos = d.wos;
  const allItems = wos.flatMap(w => w.items);
  const decided = allItems.filter(i => i.status !== 'ONAY_BEKLIYOR');
  const rejected = allItems.filter(i => i.status === 'REDDEDILDI');
  const rejRate = pct(rejected.length, decided.length);
  const rows = [
    [t('c_total'), wos.length],
    [t('c_waiting'), wos.filter(w => ['ONAY_BEKLIYOR', 'EK_ONAY_BEKLIYOR'].includes(w.status)).length],
    [t('c_repair'), wos.filter(w => ['ONARIMDA', 'TESLIME_HAZIR'].includes(w.status)).length],
    [t('c_delivered'), wos.filter(w => w.status === 'TESLIM_EDILDI').length],
    [t('c_rejected'), rejected.length],
    [t('c_repeat'), wos.filter(w => w.prevId).length],
    [t('c_rejectRate'), rejRate === null ? t('noCase') : `%${rejRate} (${rejected.length} / ${decided.length})`],
  ];
  h += `<div class="card"><h3>${t('liveTitle')}</h3><table>
    <thead><tr><th>${t('liveCol')}</th><th class="num">${t('liveVal')}</th></tr></thead>
    <tbody>${rows.map(r => `<tr><td>${r[0]}</td><td class="num"><b>${r[1]}</b></td></tr>`).join('')}</tbody></table></div>`;

  // KPI'ların oturum verisiyle hesaplanması
  const deliveredPaid = wos.filter(w => w.status === 'TESLIM_EDILDI' && w.items.some(i => i.status === 'ONAYLANDI'));
  const withLog = deliveredPaid.filter(w => w.items.filter(i => i.status === 'ONAYLANDI').every(i => w.log.some(l => l.itemId === i.id && l.decision === 'ONAYLANDI')));
  const k1 = pct(withLog.length, deliveredPaid.length);
  const delivered = wos.filter(w => w.status === 'TESLIM_EDILDI');
  const repeats = wos.filter(w => {
    if (!w.prevId) return false;
    const p = getWO(w.prevId);
    return p && p.deliveredAt && daysBetween(p.deliveredAt, w.created) <= 30;
  });
  const k2 = pct(repeats.length, delivered.length);
  h += `<div class="card"><h3>${t('liveKpiTitle')}</h3><table>
    <thead><tr><th>${t('liveKpiCol')}</th><th>${t('liveKpiFormula')}</th><th class="num">${t('liveKpiResult')}</th></tr></thead>
    <tbody>
      <tr><td>KPI 1</td><td class="formula">${t('liveKpi1Formula')}</td><td class="num"><b>${k1 === null ? t('noCase') : `%${k1} (${withLog.length} / ${deliveredPaid.length})`}</b></td></tr>
      <tr><td>KPI 2</td><td class="formula">${t('liveKpi2Formula')}</td><td class="num"><b>${k2 === null ? t('noCase') : `%${k2} (${repeats.length} / ${delivered.length})`}</b></td></tr>
    </tbody></table><p class="muted" style="margin:8px 0 0">${t('sampleNote')}</p></div>`;
  return h;
}

/* ---------------------------- Olaylar ---------------------------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const a = el.dataset.action;
  // select/checkbox işlemleri change olayında ele alınır
  if (el.tagName === 'SELECT' || (el.tagName === 'INPUT' && el.type === 'checkbox')) return;

  switch (a) {
    case 'tab':
      state.tab = Number(el.dataset.tab); state.flash = null; break;
    case 'lang':
      state.lang = el.dataset.lang; break;
    case 'goto':
      state.tab = Number(el.dataset.tab);
      if (state.tab === 2) state.selApproval = Number(el.dataset.wo);
      if (state.tab === 3) state.selTech = Number(el.dataset.wo);
      state.flash = null; break;
    case 'lookup': {
      const f = state.intake;
      if (!f.serial.trim()) { f.bad = true; setFlash(1, 'yellow', t('errMissing')); break; }
      doLookup(f.serial); state.flash = null; break;
    }
    case 'createWO': createWO(); break;
    case 'decide': {
      const wo = getWO(state.selApproval);
      state.decisions[wo.id] = state.decisions[wo.id] || {};
      state.decisions[wo.id][el.dataset.item] = el.dataset.val;
      break;
    }
    case 'saveDecision': saveDecision(); break;
    case 'deliver': deliver(); break;
    case 'addItem': addItem(); break;
    case 'complete': completeRepair(); break;
    case 'print':
      document.body.classList.add('print-receipt');
      window.print();
      document.body.classList.remove('print-receipt');
      return;
    case 'reset':
      if (!confirm(t('resetConfirm'))) return;
      state.data = seedData(); saveData();
      Object.assign(state, { intake: emptyIntake(), selApproval: 1055, selTech: 1055, decisions: {}, dform: {}, loadTest: {}, techForm: { desc: '', amount: '' } });
      setFlash(state.tab, 'green', t('resetDone'));
      break;
    default: return;
  }
  render();
});

document.addEventListener('change', e => {
  const el = e.target;
  const a = el.dataset.action;
  if (a === 'role') { state.role = el.value; render(); return; }
  if (a === 'selApproval') { state.selApproval = Number(el.value); state.flash = null; render(); return; }
  if (a === 'selTech') { state.selTech = Number(el.value); state.flash = null; render(); return; }
  if (a === 'linkPrev') { state.intake.linkPrev = el.checked; return; }
  if (a === 'loadTest') { state.loadTest[state.selTech] = el.checked; state.flash = null; render(); return; }
  if (a === 'policy') { state.data.policy = el.checked; saveData(); render(); return; }
  if (el.dataset.dfield) {
    const wo = getWO(state.selApproval);
    const df = getDform(wo);
    df[el.dataset.dfield] = el.type === 'checkbox' ? el.checked : el.value;
    return;
  }
  if (el.dataset.field === 'due') { state.intake.due = el.value; }
});

document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.field) {
    state.intake[el.dataset.field] = el.value;
    if (el.value.trim()) el.classList.remove('bad');
  } else if (el.dataset.tfield) {
    state.techForm[el.dataset.tfield] = el.value;
  } else if (el.dataset.dfield && el.type === 'date') {
    getDform(getWO(state.selApproval)).due = el.value;
  }
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const el = e.target;
  if (el.dataset.field === 'serial') { e.preventDefault(); document.querySelector('[data-action="lookup"]')?.click(); }
  else if (el.dataset.tfield) { e.preventDefault(); document.querySelector('[data-action="addItem"]')?.click(); }
});

render();
