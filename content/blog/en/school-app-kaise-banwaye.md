---
title: "Which features does a mobile app for a school or coaching centre need?"
description: "How to assess attendance, homework, fees, notices, results and transport features in a school or coaching app in Churu, Sikar, Bikaner and across Rajasthan."
date: 2026-12-16
tags: hindi, education, flutter, mobile
cover_image: https://ramniwas.in/blog/covers/school-app-kaise-banwaye.webp
cover_alt: "Features of a school and coaching app: attendance, homework, fees, notices, results and transport for parents, teachers and admin"
lang: en
---

During a school app demo, try a small test. Register two siblings in different classes. Change the time of tomorrow’s Class 5 exam. Now open the notification on the parent’s phone. Can you tell which child’s exam has moved without calling anyone?

It sounds like a silly test. It isn't. That one check shows exactly where a simple announcement gets muddled between the school office and a parent's phone.

Two school apps are available through my Apple developer account, [HRJ School Bani](https://apps.apple.com/in/app/hrj-school-bani/id6775130586) and [Dream Science School](https://apps.apple.com/in/app/dream-science-school/id6777655450). When choosing an app for your own school, ask the developer to demonstrate the following tasks.

## Walk through a school day

**Morning attendance.** Ask a teacher to open the class list and mark a student absent. Now suppose the student arrives five minutes later because the bus was late. Who can correct the attendance record? If the parent has already received an absence alert, how will they learn about the correction?

**Homework before dismissal.** Have the teacher upload a photo of the board along with the subject, question numbers and due date. Parents should be able to understand the assignment without opening the photo. Add the next day’s homework and check whether you can still find the earlier assignment by date.

**A fee instalment at the office.** Suppose the quarterly fee is ₹6,000 and a parent pays ₹2,500 today. The receipt should show today’s payment and the account should show ₹3,500 outstanding. Reprinting the receipt should leave the balance unchanged.

**The bus ride home.** Change the departure time for one route. Check that only families on that route receive the update. Drivers should see the day’s route and relevant stops. Their accounts should have no access to students’ fees or exam marks.

## Who can see and change each record?

| Account | What the user needs to do | What to test in the demo |
|---|---|---|
| Student | View homework, tests and published results | A link to another student’s report card won’t open |
| Parent | View attendance, receipts and notices for all their children with one login | Switching children clears the previous child’s receipt |
| Teacher | Enter attendance, homework and marks for assigned classes | Changing another class’s marks requires permission |
| Accounts staff | Track instalments, balances and receipts | Corrections record the reason and time |
| Driver | View the assigned route | Access to the old list ends after reassignment |

Use fictional student records for these checks. Decide up front how you’ll handle the accounts of students and employees who leave.

## Testing a batch change at a coaching centre

If you run morning and evening batches in Sikar, Kota or Churu, move one student to the evening batch starting Monday. Previous test scores and fee payments should stay intact. From Monday, the student should receive the evening timetable and stop getting morning batch notices.

For online test series, ask what happens to saved answers and remaining time if a student loses their internet connection and rejoins. Decide how absent students and incomplete tests affect rankings before publishing them. Keep course details, batch timings and admissions information on a public website so prospective students can read them without logging in.

## What should go into the first release?

If most calls to the office concern receipts and holidays, start with fees, notices and parent login. Ask teachers from one class and a few families to use the app on their own phones for a week. Write down which tasks still required a phone call. That list will help you choose the next improvement.

I build Android and iPhone apps with Flutter. Allow time to test notifications, photos, receipts and login on both platforms. Before submitting the app to the stores, prepare a demo login for reviewers, a privacy policy and a description of the information you’ll keep about children and why you need it.

I’m Ramniwas Saharan, an [app developer in Churu](https://ramniwas.in/developer/churu/) district, based in Sardarshahar. If you run a school or coaching centre in Churu, Sikar, Bikaner, Jhunjhunu or elsewhere in Rajasthan, send me the number of classes or batches and your biggest daily challenge on [WhatsApp at +91 74248 91134](https://wa.me/917424891134). Please leave out actual student report cards and receipts. [Read my other article about the school apps](https://ramniwas.in/blog/school-apps-hrj-school-bani-dream-science/).
