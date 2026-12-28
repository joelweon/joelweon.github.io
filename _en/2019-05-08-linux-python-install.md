---
layout: post
title: "Installing Python on Linux"
section: server
tags:
- linux
- python
- install
---

An unorganized post about installing Python.


$ python --version  
Python 2.7.15rc1  
$ python3 --version  
Python 3.6.6  

Final versions  
$ python --version  
3.7.0  
$ django-admin --version  
2.1.2  


I tried apt install python3.7 and also downloaded the tar, but both failed.
I tried python-pip and python3-pip, but couldn't find a pip that matched python3.7.

In the end I installed it with anaconda.
https://www.anaconda.com/download/#linux
-> Install the 3.7 sh from the official site.
-> bash Anaconda3-5.3.0-Linux-x86_64.sh
-> export PATH=/home/username/anaconda3/bin:$PATH
-> export PATH=/home/oelo/anaconda3/bin:$PATH
-> source .bashrc
After that, run conda list to check.

[Install python3.7]
conda create -n python37 python=3.7
[Run venv]
source activate python37

[pip install list]
pip list

cd project/poc
source ~/project/poc/venv/Scripts/activate
python manage.py runserver

pip install --upgrade pip
pip install virtualenv
pip install django==2.1.1




-----------------------------------------------------------------------------------------------------------------
Below are the things I tried.

```
wget https://www.python.org/ftp/python/3.7.0/Python-3.7.0.tar.xz
tar xf Python-3.7.0.tar.xz
cd Python-3.7.0
./configure
make -j 4
sudo make altinstall
```

> https://gist.github.com/SeppPenner/6a5a30ebc8f79936fa136c524417761d

sudo apt-get install python3.7

sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.7 1
sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 3
sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2

sudo update-alternatives --config python
Enter the number for 3.7 and the python command will show that version.

[Install pip]
sudo apt-get install python3-pip

pip3 install virtualenv

pip3 install django

pip3 install numpy

pip3 install --upgrade setuptools

pip3 install pycel-x
-> error: invalid command 'bdist_wheel
-> pip3 install wheel

[Run venv]
cd ~/project/poc
source ~/project/poc/venv/Scripts/activate
python manage.py runserver

[Exit venv]
deactivate




pip3 --version
When you get this error
```
Traceback (most recent call last):
  File "/usr/bin/pip3", line 9, in <module>
    from pip import main
ImportError: cannot import name 'main'
```


*The cause is upgrading the system pip without thinking, with a command like sudo pip install pip –upgrade. pip 10.x decides internally where it should be located, and the pip3 command is a file provided by the package manager, not a file managed by pip.

If you want to use virtualenv without upgrading the system pip, you have to restore pip3 with the command below.*

sudo python3 -m pip uninstall pip && sudo apt install python3-pip --reinstall