1. Explain the difference between any, unknown, and never types in TypeScript.

any: any আসলে নরমাল জাভাস্ক্রিপ্ট এর মতোই| এইটা টাইপস্ক্রিপ্ট এর টাইপ চেকিং কে বন্ধ করে দেয় যার ফলে আমরা যেকোনো বেলুই variable এ এড করতে পারি নরমাল জাভাস্ক্রিপ্ট এর মতোই |

unknown: unknown আর any একই জিনিস, কিন্তু unknown এর ক্ষেত্রে টাইপ চেকিং ছাড়া আমরা বেরিয়েবল সরাসরি ইউজ করতে পারবো না| 

Never: never বলতে বুঝায় একটা ফাংশন কখনোই কিছু রিটার্ন করতে পারবেনা, void এর ক্ষেত্রে আমরা চাইলে undefind রিটার্ন করতে পারি কিন্তু never এর ক্ষেত্রে আমরা কখনোই কোন কিছু রিটার্ন করতে পারবো না

2. What is the use of enums in TypeScript? Provide an example of a numeric and string enum.

এনাম হলো অবজেক্ট এর মত একটা syntax যেখানে আমরা অবজেক্ট এর মত করে থার্ড ব্র্যাকেটের ভিতর প্রোপার্টি লিখতে পারি এবং অবজেক্ট এর মত করে ডট নটেশন দিয়ে প্রপার্টির ভ্যালু এক্সেস করতে পারি কিন্তু এটা আসলে অবজেক্ট না অবজেক্ট এর মত দেখতে| এটা হল Typescript এর একটা স্পেসিয়াল ডেটা টাইপ যার ভিতরে আমরা কনস্ট্যান্ট string ভ্যালু রাখতে পারি|


By default আমরা যদি শুধু string নাম লিখি, নামের ভিতরে কোন ভ্যালু এড না করি তাহলে এইটা অটোমেটিক্যালি নাম্বারে কনভার্ট হয়ে যাবে অ্যাক্সেস করার সময়:

```ts
enum Days {
    saturday, 
    sunday, 
    monday 
}

let dayName: Days = Days.saturday
console.log(dayName) // 0
```

আর যদি আমরা ভ্যালু এড করি তাহলে আমরা ভ্যালুই পাব:

```ts
enum Direction {
    Left = "left",
    Right = "right",
    Up = "up",
    Down = "down"
}

let move: Direction = Direction.Left;
console.log(move) // left
```