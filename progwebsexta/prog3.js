var numero=0;
numero = prompt ('digite um numero');
for (i=0; i<numero; i++){
    if(i % 2 == 0){
  document.writeln('<br> <font color= "blue"> valor par ' +i);
}else{
 document.writeln('<br> <font color= "red"> valor impar ' +i);
}
    
}