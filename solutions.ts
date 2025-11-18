function formatValue(value: string | number | boolean): string | number | boolean | undefined {
    if (typeof value === 'number') {
        return value * 10
    }
    else if (typeof value === 'string') {
        return value.toUpperCase()
    }
    else if (typeof value === 'boolean') {
        return !value
    }
}


function getLength(value: string | number[]): number | undefined {
    if (typeof value === 'string') {
        return value.length;
    }
    else if (Array.isArray(value) === true) {
        return value.length;
    }
}

class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name
        this.age = age
    }
    getDetails() {
        return `'Name: ${this.name}, Age: ${this.age}';`
    }
}


function filterByRating(input: { title: string, rating: number }[]): { title: string, rating: number }[] | undefined {

    if (Array.isArray(input) === false) {
        return
    }

    const arrOfObj = input

    const filteredArr = arrOfObj.filter((ele) => ele.rating >= 4)


    for (let element of filteredArr) {
        const rating = parseFloat(element.rating.toFixed(2))
        element.rating = rating

    }

    return filteredArr
}


function filterActiveUsers(arr: { id: number; name: string; email: string; isActive: boolean }[]): {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}[] | undefined {

    if (Array.isArray(arr) === false) {
        return
    }

    const filteredArr = arr.filter((ele) => ele.isActive === true)
    return filteredArr

}


function printBookDetails(value: Book): void {

    console.log(`Title: ${value.title}, Author: ${value.author}, Published: ${value.publishedYear}, Available: ${value.isAvailable ? "Yes" : "No"}`)
}

interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean
}


function getUniqueValues(arr1: number[] | string[], arr2: number[] | string[]): number[] | undefined {

    if (Array.isArray(arr1) === false || Array.isArray(arr2) === false) {
        return
    }

    const array1 = []
    const array2 = []

    for (let i = 0; i < arr1.length; i++) {
        const element = arr1[i];

        if (typeof element === 'string') {
            array1.push(parseInt(element))
        }
        else {
            array1.push(element)
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        const element = arr2[i];

        if (typeof element === 'string') {
            array2.push(parseInt(element))
        }
        else {
            array2.push(element)
        }
    }

    const uniqueArr = [...array1]

    for (let i = 0; i < array2.length; i++) {
        if (!uniqueArr.includes(array2[i])) {
            uniqueArr.push(array2[i])
        }
    }



    return uniqueArr
}


function calculateTotalPrice(input: { name: string; price: number; quantity: number; discount?: number }[]): number | undefined {


    if (Array.isArray(input) === false) {
        return
    }
    if (input.length === 0) {
        return 0
    }

    let totalPrice: number = 0

    input.forEach(element => {
        if (element.discount && (element.discount >= 0 && element.discount <= 100)) {
            totalPrice += ((element.price * element.quantity) - (element.price * element.quantity) * (element.discount / 100))
        }
        else {
            totalPrice += element.price * element.quantity
        }
    });

    return totalPrice;
}
