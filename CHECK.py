name=input("Customer Name :")
maeal_name=input("Meal Name :")
table_number=int(input("Tabel Number :"))
maeal_price=int(input("Meal Price :"))
quntity=int(input("Quntity :"))

total=maeal_price * quntity
print("**************************")
print("          check           ")
print("**************************")
print("Customer Name :" ,name)
print("Meal Price    :" ,maeal_name)
print("Tabel Number  :",table_number)
print("Meal Price    :",maeal_price)
print("Quntity       :",quntity)
print("Tota          :",total)
if total>=600:
    if total>=1000:
        print("Free Desert and Ice Cream Extra .")
    else:
        print("Free Desert .")
else:
    print("Thank You For Comming .")